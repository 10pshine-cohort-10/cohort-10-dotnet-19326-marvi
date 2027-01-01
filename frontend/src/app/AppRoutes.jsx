import { Routes, Route, Navigate } from "react-router-dom";
import AppLayout from "../components/layout/AppLayout";
import ProtectedRoute from "../components/common/ProtectedRoute";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";

function PlaceholderPage({ title, description }) {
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

export default function AppRoutes() {
    return (
        <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            <Route element={<ProtectedRoute />}>
                <Route element={<AppLayout />}>
                    <Route path="/" element={<Navigate to="/dashboard" replace />} />
                    <Route
                        path="/dashboard"
                        element={
                            <PlaceholderPage
                                title="Dashboard"
                                description="Your task activity at a glance."
                            />
                        }
                    />
                    <Route
                        path="/tasks"
                        element={
                            <PlaceholderPage
                                title="My Tasks"
                                description="Manage and organize your tasks."
                            />
                        }
                    />
                    <Route
                        path="/notifications"
                        element={
                            <PlaceholderPage
                                title="Notifications"
                                description="Stay updated with your task activity."
                            />
                        }
                    />
                </Route>
            </Route>

            <Route element={<ProtectedRoute allowedRoles={["Admin"]} />}>
                <Route element={<AppLayout />}>
                    <Route
                        path="/admin/users"
                        element={
                            <PlaceholderPage
                                title="User Management"
                                description="Manage application users."
                            />
                        }
                    />
                    <Route
                        path="/admin/categories"
                        element={
                            <PlaceholderPage
                                title="Categories"
                                description="Organize tasks into categories."
                            />
                        }
                    />
                </Route>
            </Route>

            <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
    );
}
