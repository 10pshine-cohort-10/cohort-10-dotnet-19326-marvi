import { Search, Bell, ChevronDown } from "lucide-react";

export default function Topbar() {
    return (
        <header className="topbar">
            <div className="topbar-search">
                <Search size={18} />
                <input type="search" placeholder="Search tasks, projects..." />
                <span className="search-shortcut">Ctrl K</span>
            </div>

            <div className="topbar-actions">
                <button className="icon-button" aria-label="Notifications">
                    <Bell size={20} />
                    <span className="notification-dot"></span>
                </button>
                <div className="topbar-profile">
                    <div className="profile-avatar">A</div>
                    <div className="profile-info">
                        <strong>Administrator</strong>
                        <small>Admin</small>
                    </div>
                    <ChevronDown size={16} />
                </div>
            </div>
        </header>
    );
}
