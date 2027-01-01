import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { CheckSquare, Eye, EyeOff } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

export default function Register() {
    const navigate = useNavigate();
    const { register, isAuthenticated, loading } = useAuth();

    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");

    if (isAuthenticated) {
        return <Navigate to="/dashboard" replace />;
    }

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError("");

        if (!/^[A-Za-z0-9._%+-]+@gmail\.com$/i.test(email)) {
            setError("Please use a valid Gmail address.");
            return;
        }

        if (password.length < 8 || password.length > 64) {
            setError("Password must contain between 8 and 64 characters.");
            return;
        }

        if (password !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        try {
            await register({ fullName, email, password });
            navigate("/dashboard", { replace: true });
        } catch (err) {
            const data = err.response?.data;

            setError(
                data?.message ||
                (Array.isArray(data?.errors) ? data.errors.join(" ") : "") ||
                "Registration failed. Please try again."
            );
        }
    };

    return (
        <main className="auth-page">
            <section className="auth-card auth-card-register">
                <div className="auth-brand">
                    <span className="auth-brand-icon">
                        <CheckSquare size={25} />
                    </span>
                    <span>TaskFlow</span>
                </div>

                <div className="auth-heading">
                    <h1>Create your account</h1>
                    <p>Join TaskFlow and organize your work efficiently.</p>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="auth-field">
                        <label htmlFor="register-name">Full name</label>
                        <input
                            id="register-name"
                            type="text"
                            placeholder="Enter your full name"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            maxLength={100}
                            required
                        />
                    </div>

                    <div className="auth-field">
                        <label htmlFor="register-email">Email address</label>
                        <input
                            id="register-email"
                            type="email"
                            placeholder="Enter your Gmail address"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className="auth-field">
                        <label htmlFor="register-password">Password</label>

                        <div className="auth-password">
                            <input
                                id="register-password"
                                type={showPassword ? "text" : "password"}
                                placeholder="Create a password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                minLength={8}
                                maxLength={64}
                                required
                            />

                            <button
                                type="button"
                                className="auth-eye"
                                onClick={() => setShowPassword(!showPassword)}
                                aria-label="Toggle password visibility"
                            >
                                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                            </button>
                        </div>
                    </div>

                    <div className="auth-field">
                        <label htmlFor="register-confirm">Confirm password</label>
                        <input
                            id="register-confirm"
                            type="password"
                            placeholder="Confirm your password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            required
                        />
                    </div>

                    {error && <div className="auth-error">{error}</div>}

                    <button className="auth-submit" type="submit" disabled={loading}>
                        {loading ? "Creating account..." : "Create account"}
                    </button>
                </form>

                <p className="auth-footer">
                    Already have an account? <Link to="/login">Sign in</Link>
                </p>
            </section>
        </main>
    );
}
