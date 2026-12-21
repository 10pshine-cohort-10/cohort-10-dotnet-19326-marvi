import { NavLink } from "react-router-dom";
import {
    LayoutDashboard, ListTodo, Bell,
    Users, FolderKanban, CheckSquare
} from "lucide-react";

const links = [
    { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { name: "My Tasks", path: "/tasks", icon: ListTodo },
    { name: "Notifications", path: "/notifications", icon: Bell },
];

const adminLinks = [
    { name: "Users", path: "/admin/users", icon: Users },
    { name: "Categories", path: "/admin/categories", icon: FolderKanban },
];

export default function Sidebar() {
    return (
        <aside className="sidebar">
            <div className="brand">
                <div className="brand-icon"><CheckSquare size={22} /></div>
                <span>TaskFlow</span>
            </div>

            <div className="nav-label">WORKSPACE</div>
            <nav className="sidebar-nav">
                {links.map(({ name, path, icon: Icon }) => (
                    <NavLink key={path} to={path} className={({ isActive }) => `sidebar-link ${isActive ? "active" : ""}`}>
                        <Icon size={19} />
                        <span>{name}</span>
                    </NavLink>
                ))}
            </nav>

            <div className="nav-label admin-label">ADMINISTRATION</div>
            <nav className="sidebar-nav">
                {adminLinks.map(({ name, path, icon: Icon }) => (
                    <NavLink key={path} to={path} className={({ isActive }) => `sidebar-link ${isActive ? "active" : ""}`}>
                        <Icon size={19} />
                        <span>{name}</span>
                    </NavLink>
                ))}
            </nav>

            <div className="sidebar-bottom">
                <div className="sidebar-user-avatar">A</div>
                <div>
                    <strong>My Workspace</strong>
                    <small>Task Management</small>
                </div>
            </div>
        </aside>
    );
}
