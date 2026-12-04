import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import API from "../services/api";
import "./Login.css";

function Login() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            setLoading(true);

            const response = await API.post("/auth/login", formData);

            localStorage.setItem("token", response.data.token);
            localStorage.setItem("user", JSON.stringify(response.data.user));

            navigate("/dashboard");

        } catch (err) {
            setError(
                err.response?.data?.message || "Login failed. Check your credentials."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">

            <div className="auth-left">
                <Link to="/" className="auth-logo">
                    <span className="logo-icon">H</span>
                    HostelHub
                </Link>

                <div className="auth-message">
                    <span className="eyebrow">WELCOME BACK</span>

                    <h1>Your space is just a few clicks <em>away.</em></h1>

                    <p>
                        Log in to explore available accommodation,
                        manage your bookings and find your place.
                    </p>
                </div>

                <span className="auth-footer">
                    Find your space. Find your rhythm.
                </span>
            </div>

            <div className="auth-right">

                <Link to="/" className="back-home">
                    <ArrowLeft size={16} /> Back to home
                </Link>

                <div className="auth-form-container">

                    <span className="eyebrow">STUDENT PORTAL</span>

                    <h2>Welcome back</h2>

                    <p className="auth-description">
                        Enter your details to access your account.
                    </p>

                    <form onSubmit={handleSubmit}>

                        <div className="form-group">
                            <label>Email address</label>

                            <input
                                type="email"
                                name="email"
                                placeholder="you@example.com"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Password</label>

                            <input
                                type="password"
                                name="password"
                                placeholder="Enter your password"
                                value={formData.password}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        {error && (
                            <div className="auth-error">{error}</div>
                        )}

                        <button
                            type="submit"
                            className="auth-submit"
                            disabled={loading}
                        >
                            {loading ? "Logging in..." : "Log in"}
                            {!loading && <ArrowRight size={18} />}
                        </button>

                    </form>

                    <p className="auth-switch">
                        Don't have an account?{" "}
                        <Link to="/register">Create one</Link>
                    </p>

                </div>
            </div>

        </div>
    );
}

export default Login;