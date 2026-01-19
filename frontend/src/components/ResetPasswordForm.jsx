import React, { useState } from "react";
import { toast } from 'react-toastify';

function ResetPasswordForm({ token, onClose }) {
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const handleReset = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const response = await fetch("http://localhost:8080/api/auth/reset-password", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ token, newPassword: password }),
            });
            if (response.ok) {
                toast.success("Password changed! You can login now.");
                setPassword("");
                if (onClose) onClose();
            }else {
                const data = await response.text();
                toast.error(data || "Invalid or expired token");
            }
        } catch (err) {
            console.error(err);
            toast.error("Failed to reset password.");
        } finally {
            setLoading(false);
        }
    };

    const handleOverlayClick = (e) => {
        if (e.target === e.currentTarget && onClose) onClose();
    };

    return (
        <div className="reset-overlay" onClick={handleOverlayClick} >
            <div className="small-reset-contents">
                <div className="reset-modal-header">
                <h2 className="reset-modal-title">Reset Password</h2>
                </div>
                <form name="reset-password-form" onSubmit={handleReset}>
                    <label className="small-reset-label">Enter new password</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        autoComplete="new-password"
                    />
                    <div className="reset-buttons">
                        <button type="submit" className="reset-submit-btn" disabled={loading}>
                            {loading ? "Saving..." : "Reset"}
                        </button>
                    <button type="button" button className="reset-back-btn"  onClick={onClose}>Cancel</button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default ResetPasswordForm;
