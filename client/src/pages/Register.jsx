import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import API from "../services/api";
import "./Register.css";

function Register() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        registrationNumber: "",
        password: "",
        confirmPassword: ""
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

        if (formData.password !== formData.confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        if (formData.password.length < 6) {
            setError("Password must contain at least 6 characters.");
            return;
        }

        try {
            setLoading(true);

            const response = await API.post("/auth/register", {
                name: formData.name,
                email: formData.email,
                registrationNumber: formData.registrationNumber,
                password: formData.password,
                role: "student"
            });

            localStorage.setItem("token", response.data.token);
            localStorage.setItem("user", JSON.stringify(response.data.user));

            navigate("/dashboard");

        } catch (err) {
            setError(
                err.response?.data?.message || "Registration failed. Please try again."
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
                    <span className="eyebrow">WELCOME TO HOSTELHUB</span>
                    <h1>Your next chapter starts with a <em>place to call home.</em></h1>
                    <p>
                        Create your account, explore available accommodation
                        and reserve your own space.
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
                    <span className="eyebrow">GET STARTED</span>
                    <h2>Create your account</h2>
                    <p className="auth-description">
                        Enter your details to register as a student.
                    </p>

                    <form onSubmit={handleSubmit}>

                        <div className="form-group">
                            <label>Full name</label>
                            <input
                                type="text"
                                name="name"
                                placeholder="Enter your full name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                        </div>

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
                            <label>Registration number</label>
                            <input
                                type="text"
                                name="registrationNumber"
                                placeholder="Enter your student registration number"
                                value={formData.registrationNumber}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Password</label>
                            <input
                                type="password"
                                name="password"
                                placeholder="At least 6 characters"
                                value={formData.password}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Confirm password</label>
                            <input
                                type="password"
                                name="confirmPassword"
                                placeholder="Enter your password again"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        {error && <div className="auth-error">{error}</div>}

                        <button
                            type="submit"
                            className="auth-submit"
                            disabled={loading}
                        >
                            {loading ? "Creating account..." : "Create account"}
                            {!loading && <ArrowRight size={18} />}
                        </button>

                    </form>

                    <p className="auth-switch">
                        Already have an account? <Link to="/login">Log in</Link>
                    </p>
                </div>
            </div>

        </div>
    );
}

export default Register;