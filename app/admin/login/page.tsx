    "use client";

    import React, { useState } from "react";
    import { useRouter } from "next/navigation";
    import { Lock, User, Eye, EyeOff, LogIn } from "lucide-react";
    import authUsersJson from "../data/authUsers.json";
    import { ADMIN_SESSION_STORAGE_KEY } from "../lib/session";
    import "../overview.css";
    import "../admin-root.css";
    import "./login.css";

    
    export default function AdminLoginPage() {
    const router = useRouter();
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [errorMsg, setErrorMsg] = useState("");

    const handleLoginSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setErrorMsg("");

        const trimmedUser = username.trim().toLowerCase();
        const matchedUser = authUsersJson.find(
        (u) =>
            u.username.toLowerCase() === trimmedUser && u.password === password
        );

        if (!matchedUser) {
        setErrorMsg("Invalid admin username or password.");
        return;
        }

        try {
        window.localStorage.setItem(
            ADMIN_SESSION_STORAGE_KEY,
            JSON.stringify({
            id: matchedUser.id,
            username: matchedUser.username,
            fullName: matchedUser.fullName,
            firstName: matchedUser.firstName,
            initials: matchedUser.initials,
            role: matchedUser.role,
            loggedInAt: new Date().toISOString(),
            })
        );
        } catch {
        // Ignore storage quota errors
        }

        router.replace("/admin");
    };

    return (
        <div className="see-admin-root">
        <div className="login-page-shell">
        <div className="login-card">
            <div className="login-brand-row">
            <div className="login-brand-badge">SEE</div>
            <div>
                <p className="login-eyebrow">Social Enterprise Ethiopia</p>
                <strong style={{ fontSize: 15, color: "#0f172a" }}>
                Registry Admin Portal
                </strong>
            </div>
            </div>

            <h1 className="login-title">Sign in</h1>
            <p className="login-subtitle">
            Enter your authorized administrator credentials to access the SEE
            Registry dashboard.
            </p>

            <form className="login-form" onSubmit={handleLoginSubmit}>
            <div className="login-field">
                <label htmlFor="admin-username" className="login-label">
                Username
                </label>
                <div className="login-input-wrap">
                <User size={16} className="login-input-icon" />
                <input
                    id="admin-username"
                    type="text"
                    className="login-input"
                    placeholder="Enter admin username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                    autoComplete="username"
                />
                </div>
            </div>

            <div className="login-field">
                <label htmlFor="admin-password" className="login-label">
                Password
                </label>
                <div className="login-input-wrap">
                <Lock size={16} className="login-input-icon" />
                <input
                    id="admin-password"
                    type={showPassword ? "text" : "password"}
                    className="login-input"
                    placeholder="Enter password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    autoComplete="current-password"
                />
                <button
                    type="button"
                    className="login-eye-btn"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
                </div>
            </div>

            {errorMsg && (
                <div className="login-error-box" role="alert">
                {errorMsg}
                </div>
            )}

            <button type="submit" className="login-submit-btn">
                <LogIn size={16} /> Sign In to Dashboard
            </button>
            </form>
        </div>
        </div>
        </div>
    );
    }