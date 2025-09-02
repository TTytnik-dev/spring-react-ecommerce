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
            <div className="reset-contents">
                <h2>Reset Password</h2>
                <form onSubmit={handleReset}>
                    <input
                        type="password"
                        placeholder="Enter new password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                    <button type="submit">Reset</button>
                    <button type="button" onClick={onClose}>Cancel</button>
                </form>
            </div>
        </div>
    );
}

export default ResetPasswordForm;
