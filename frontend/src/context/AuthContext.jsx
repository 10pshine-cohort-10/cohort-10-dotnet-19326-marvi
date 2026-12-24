import { createContext, useContext, useState } from "react";
import authService from "../services/authService";

const AuthContext = createContext(null);

function getSavedUser() {
    const token = localStorage.getItem("taskflow_token");
    const savedUser = localStorage.getItem("taskflow_user");

    if (!token || !savedUser) {
        return null;
    }

    try {
        return JSON.parse(savedUser);
    } catch {
        localStorage.removeItem("taskflow_token");
        localStorage.removeItem("taskflow_user");
        return null;
    }
}

function normalizeUser(data) {
    return {
        userId: data.userId,
        fullName: data.fullName,
        email: data.email,
        roles: Array.isArray(data.roles) ? data.roles : [],
    };
}

export function AuthProvider({ children }) {
    const [user, setUser] = useState(getSavedUser);
    const [loading, setLoading] = useState(false);

    const saveSession = (data) => {
        if (!data?.token) {
            throw new Error("The server did not return an authentication token.");
        }

        const currentUser = normalizeUser(data);

        localStorage.setItem("taskflow_token", data.token);
        localStorage.setItem("taskflow_user", JSON.stringify(currentUser));

        setUser(currentUser);
        return currentUser;
    };

    const login = async (credentials) => {
        setLoading(true);

        try {
            const data = await authService.login(credentials);
            return saveSession(data);
        } finally {
            setLoading(false);
        }
    };

    const register = async (userData) => {
        setLoading(true);

        try {
            const data = await authService.register(userData);
            return saveSession(data);
        } finally {
            setLoading(false);
        }
    };

    const logout = () => {
        localStorage.removeItem("taskflow_token");
        localStorage.removeItem("taskflow_user");
        setUser(null);
    };

    const isAdmin = user?.roles?.includes("Admin") ?? false;

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                login,
                register,
                logout,
                isAdmin,
                isAuthenticated: Boolean(user && localStorage.getItem("taskflow_token")),
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth must be used inside AuthProvider");
    }

    return context;
}
