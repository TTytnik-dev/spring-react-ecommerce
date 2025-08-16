import React, {useState} from "react";
import '../styles/LoginModal.css'

function LoginModal({onClose, onForgotPassword, onRegister}) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleOverlayClick = (e) => {

        if (e.target === e.currentTarget) {
            onClose();
        }
    };

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const responce = await fetch("http://localhost:8080/api/auth/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email: email,
                    password: password
                })
            });

            if (responce.ok) {
                const token = await responce.text()
                localStorage.setItem("token", token);
                alert('Successfully logged in!');
                onClose();
            } else {
                alert('Invalid credentials');
            }
        } catch (error) {
            console.error("Error during login:", error);
            alert("Server error");
        }
    };


    return (

        <div className="modal-overlay" onClick={handleOverlayClick}>
            <div className="modal-contents">
                <div className="modal-header">
                    <button className="close-btn" onClick={onClose} aria-label="Close">✖</button>
                    <h2 className="modal-title">Login</h2>
                </div>
                <form onSubmit={handleLogin}>
                    <label>Email Address</label>
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required/>

                    <div className="password-label-row">
                        <label>Password</label>
                        <span className="forgot-password" onClick={onForgotPassword}> Forgot password?</span>
                    </div>
                    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required/>
                    <button className="submit-btn" onClick={onClose}>Login</button>
                </form>
                <div className="register-message">
                    <div className="register-separator">
                        <span>New here?</span>
                    </div>
                    <button className="registration-btn" onClick={onRegister}>Create an account</button>
                </div>
            </div>
        </div>
    );
}

export default LoginModal;