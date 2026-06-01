import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

function Login() {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const res = await axios.post(
                "http://127.0.0.1:8000/api/login",
                {
                    username,
                    password
                }
            );

            localStorage.setItem("token", res.data.token);
            localStorage.setItem(
                "user",
                JSON.stringify({
                    username: res.data.username,
                    role: res.data.role
                })
            );

            toast.success("Login successful");

            setTimeout(() => {
                navigate("/dashboard");
            }, 1000);

        } catch (err) {
            toast.error("Invalid username or password");
        }
    };

    return (
        <div className="login-container">

            <div className="login-card">

                <h2>Welcome Back</h2>

                <form onSubmit={handleLogin}>

                    <input
                        type="text"
                        placeholder="Username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />

                    <button type="submit">Login</button>

                    <div className="auth-links">
                        <p>
                            <Link to="/forgot-password">Forgot Password?</Link>
                        </p>

                        <p>
                            Don't have an account?
                            <Link to="/signup"> Signup</Link>
                        </p>
                    </div>

                </form>

            </div>
        </div>
    );
}

export default Login;