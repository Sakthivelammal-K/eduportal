import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

function ForgotPassword() {
    const [email, setEmail] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await axios.post("http://127.0.0.1:8000/api/forgot-password", {
                email,
            });

            toast.success("Reset link sent to your email");
        } catch (err) {
            toast.error(err.response?.data?.message || "Something went wrong");
        }
    };

    return (
        <div className="forgot-clean">

            <div className="forgot-box">

                <div className="icon">🔐</div>

                <h2>Forgot your password?</h2>
                <p>
                    No worries. Enter your email and we’ll send you a reset link.
                </p>

                <form onSubmit={handleSubmit}>
                    <input
                        type="email"
                        placeholder="Email address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <button type="submit">
                        Send reset link
                    </button>
                </form>

                <a href="/login">← Back to login</a>

            </div>

        </div>
    );
}

export default ForgotPassword;