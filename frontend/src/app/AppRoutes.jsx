import { Routes, Route, Navigate } from "react-router-dom";
import AppLayout from "../components/layout/AppLayout";
import Dashboard from "../pages/dashboard/Dashboard";

export default function AppRoutes() {
    return (
        <Routes>
            <Route element={<AppLayout />}>
                <Route path="/" element={<Navigate to="/dashboard" replace />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/tasks" element={<Page title="My Tasks" description="Manage and organize your tasks." />} />
                <Route path="/notifications" element={<Page title="Notifications" description="Stay updated with your task activity." />} />
                <Route path="/admin/users" element={<Page title="User Management" description="Manage application users." />} />
                <Route path="/admin/categories" element={<Page title="Categories" description="Organize tasks into categories." />} />
            </Route>
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
    );
}

function Page({ title, description }) {
    return (
        <div className="page-content">
            <div className="page-heading">
                <div>
                    <h1>{title}</h1>
                    <p>{description}</p>
                </div>
            </div>
            <div className="empty-panel">This section is coming soon.</div>
        </div>
    );
}
