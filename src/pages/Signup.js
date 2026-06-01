import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

function Signup() {

    const [form, setForm] = useState({
        username: "",
        email: "",
        password: "",
        role: "student"
    });

    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSignup = async (e) => {
        e.preventDefault();

        try {
            await axios.post(
                "http://127.0.0.1:8000/api/signup",
                form
            );

            toast.success("Account created successfully");

            setTimeout(() => {
                navigate("/");
            }, 1000);

        } catch (err) {
            toast.error(
                err.response?.data?.message || "Signup failed"
            );
        }
    };

    return (
        <div className="auth-page">

            <div className="auth-right">

                <div className="auth-card">

                    <h2>Sign Up</h2>

                    <form onSubmit={handleSignup}>

                        <input
                            name="username"
                            placeholder="Username"
                            onChange={handleChange}
                        />

                        <input
                            name="email"
                            placeholder="Email"
                            onChange={handleChange}
                        />

                        <input
                            type="password"
                            name="password"
                            placeholder="Password"
                            onChange={handleChange}
                        />

                        <select name="role" onChange={handleChange} required>
    <option value="" disabled selected hidden>
        Select role
    </option>
    <option value="student">Student</option>
    <option value="teacher">Teacher</option>
</select>
                        <button type="submit">
                            Create Account
                        </button>

                    </form>
                    <p className="signup-footer">
                Already have an account? <span onClick={() => navigate("/login")}>Login</span>
            </p>

                </div>
            </div>
        </div>
    );
}

export default Signup;