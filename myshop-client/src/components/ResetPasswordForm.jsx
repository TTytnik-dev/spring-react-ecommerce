import React, { useState } from "react";

function ResetPasswordForm({ token, onClose }) {
    const [password, setPassword] = useState("");

    const handleReset = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch("http://localhost:8080/api/auth/reset-password", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ token, newPassword: password }),
            });
            const data = await response.text();
            alert(data);
            if (response.ok) onClose();
        } catch (err) {
            console.error(err);
            alert("Ошибка сброса пароля");
        }
    };

    return (
        <div className="reset-overlay">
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
                    <button type="submit" className="reset-submit-btn">Reset</button>
                    <button type="button" button className="reset-back-btn"  onClick={onClose}>Cancel</button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default ResetPasswordForm;
