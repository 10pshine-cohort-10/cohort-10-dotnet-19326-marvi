import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import ProfileDrawer from "./ProfileDrawer";

export default function AppLayout() {
    const [profileOpen, setProfileOpen] = useState(false);

    return (
        <div className="app-shell">
            <Sidebar />

            <main className="main-area">
                <Topbar onProfileClick={() => setProfileOpen(true)} />
                <Outlet />
            </main>

            <ProfileDrawer
                isOpen={profileOpen}
                onClose={() => setProfileOpen(false)}
            />
        </div>
    );
}
