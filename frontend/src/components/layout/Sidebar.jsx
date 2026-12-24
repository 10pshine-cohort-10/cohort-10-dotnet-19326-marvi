import { NavLink } from "react-router-dom";
import {
    LayoutDashboard,
    ListTodo,
    Bell,
    Users,
    FolderKanban,
    CheckSquare,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";

export default function Sidebar() {
    const { user, isAdmin } = useAuth();

    const mainLinks = [
        { label: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
        { label: "My Tasks", path: "/tasks", icon: ListTodo },
        { label: "Notifications", path: "/notifications", icon: Bell },
    ];

    const adminLinks = [
        { label: "User Management", path: "/admin/users", icon: Users },
        { label: "Categories", path: "/admin/categories", icon: FolderKanban },
    ];

    const initials = (user?.fullName || "User")
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0].toUpperCase())
        .join("");

    return (
        <aside className="sidebar">
            <div className="sidebar-brand">
                <span className="sidebar-brand-icon"><CheckSquare size={23} /></span>
                <span>TaskFlow</span>
            </div>

            <div className="sidebar-section-label">WORKSPACE</div>

            <nav className="sidebar-nav">
                {mainLinks.map(({ label, path, icon: Icon }) => (
                    <NavLink
                        key={path}
                        to={path}
                        className={({ isActive }) =>
                            `sidebar-link ${isActive ? "active" : ""}`
                        }
                    >
                        <Icon size={19} />
                        <span>{label}</span>
                    </NavLink>
                ))}
            </nav>

            {isAdmin && (
                <>
                    <div className="sidebar-section-label admin-label">ADMINISTRATION</div>
                    <nav className="sidebar-nav">
                        {adminLinks.map(({ label, path, icon: Icon }) => (
                            <NavLink
                                key={path}
                                to={path}
                                className={({ isActive }) =>
                                    `sidebar-link ${isActive ? "active" : ""}`
                                }
                            >
                                <Icon size={19} />
                                <span>{label}</span>
                            </NavLink>
                        ))}
                    </nav>
                </>
            )}

            <div className="sidebar-user">
                <div className="sidebar-avatar">{initials || "U"}</div>
                <div className="sidebar-user-info">
                    <strong>{user?.fullName || "User"}</strong>
                    <span>{isAdmin ? "Administrator" : "Regular User"}</span>
                </div>
            </div>
        </aside>
    );
}
