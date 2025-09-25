import { useState } from "react";
import { useSearchParams } from "react-router-dom";

function ResetPasswordPage() {
    const [params] = useSearchParams();
    const token = params.get("token");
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
            if (response.ok) {
                navigate("/login");
            }
        } catch (error) {
            console.error(error);
            alert("Error resetting password");
        }
    };

    return (
        <form onSubmit={handleReset}>
            <h2>Reset Password</h2>
            <input
                type="password"
                placeholder="Enter new password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
            />
            <button type="submit">Reset</button>
        </form>
    );
}

export default ResetPasswordPage;
