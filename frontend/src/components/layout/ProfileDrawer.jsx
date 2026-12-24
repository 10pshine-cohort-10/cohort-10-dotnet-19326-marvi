import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
    X,
    Mail,
    ShieldCheck,
    UserRound,
    LogOut,
    CheckCircle2
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";

export default function ProfileDrawer({ isOpen, onClose }) {
    const navigate = useNavigate();
    const { user, isAdmin, logout } = useAuth();

    useEffect(() => {
        if (!isOpen) return;

        const handleEscape = (event) => {
            if (event.key === "Escape") onClose();
        };

        document.addEventListener("keydown", handleEscape);
        document.body.style.overflow = "hidden";

        return () => {
            document.removeEventListener("keydown", handleEscape);
            document.body.style.overflow = "";
        };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    const initials = (user?.fullName || "User")
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0].toUpperCase())
        .join("");

    const handleLogout = () => {
        onClose();
        logout();
        navigate("/login", { replace: true });
    };

    return (
        <div className="profile-overlay" onMouseDown={onClose}>
            <aside
                className="profile-drawer"
                role="dialog"
                aria-modal="true"
                aria-labelledby="profile-title"
                onMouseDown={(event) => event.stopPropagation()}
            >
                <div className="profile-drawer-header">
                    <div>
                        <span className="profile-eyebrow">ACCOUNT</span>
                        <h2 id="profile-title">My Profile</h2>
                    </div>

                    <button
                        type="button"
                        className="profile-close"
                        onClick={onClose}
                        aria-label="Close profile"
                    >
                        <X size={20} />
                    </button>
                </div>

                <div className="profile-hero">
                    <div className="profile-large-avatar">
                        {initials || "U"}
                    </div>

                    <h3>{user?.fullName || "User"}</h3>
                    <p>{user?.email || "No email available"}</p>

                    <span className="profile-role-badge">
                        <ShieldCheck size={14} />
                        {isAdmin ? "Administrator" : "Regular User"}
                    </span>
                </div>

                <div className="profile-details">
                    <h3>Account Information</h3>

                    <div className="profile-detail-item">
                        <div className="profile-detail-icon">
                            <UserRound size={18} />
                        </div>
                        <div>
                            <span>Full Name</span>
                            <strong>{user?.fullName || "Not available"}</strong>
                        </div>
                    </div>

                    <div className="profile-detail-item">
                        <div className="profile-detail-icon">
                            <Mail size={18} />
                        </div>
                        <div>
                            <span>Email Address</span>
                            <strong>{user?.email || "Not available"}</strong>
                        </div>
                    </div>

                    <div className="profile-detail-item">
                        <div className="profile-detail-icon">
                            <ShieldCheck size={18} />
                        </div>
                        <div>
                            <span>Account Role</span>
                            <strong>{isAdmin ? "Admin" : "Regular User"}</strong>
                        </div>
                    </div>

                    <div className="profile-account-status">
                        <CheckCircle2 size={17} />
                        <span>Signed in to TaskFlow</span>
                    </div>
                </div>

                <div className="profile-drawer-footer">
                    <button
                        type="button"
                        className="profile-logout-button"
                        onClick={handleLogout}
                    >
                        <LogOut size={18} />
                        Sign Out
                    </button>

                    <p>TaskFlow · Task Management System</p>
                </div>
            </aside>
        </div>
    );
}
