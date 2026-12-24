import { useNavigate } from "react-router-dom";
import { Bell, LogOut, UserRound } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

export default function Topbar({ onProfileClick }) {
    const navigate = useNavigate();
    const { user, isAdmin, logout } = useAuth();

    const initials = (user?.fullName || "User")
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0].toUpperCase())
        .join("");

    const handleLogout = () => {
        logout();
        navigate("/login", { replace: true });
    };

    return (
        <header className="topbar">
            <div className="topbar-welcome">
                <span>Welcome back,</span>
                <strong>{user?.fullName || "User"}</strong>
            </div>

            <div className="topbar-actions">
                <button
                    type="button"
                    className="topbar-icon-button"
                    onClick={() => navigate("/notifications")}
                    aria-label="Notifications"
                    title="Notifications"
                >
                    <Bell size={20} />
                </button>

                <button
                    type="button"
                    className="topbar-user topbar-profile-button"
                    onClick={onProfileClick}
                    aria-label="Open profile"
                    title="View profile"
                >
                    <div className="topbar-avatar">{initials || "U"}</div>

                    <div className="topbar-user-details">
                        <strong>{user?.fullName || "User"}</strong>
                        <span>{isAdmin ? "Administrator" : "Regular User"}</span>
                    </div>

                    <UserRound size={17} />
                </button>

                <button
                    type="button"
                    className="topbar-logout"
                    onClick={handleLogout}
                    title="Logout"
                    aria-label="Logout"
                >
                    <LogOut size={19} />
                    <span>Logout</span>
                </button>
            </div>
        </header>
    );
}
