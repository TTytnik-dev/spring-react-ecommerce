import React, {useContext, useEffect, useState} from "react";
import '../styles/LoginModal.css'
import { toast } from 'react-toastify';
import {AuthContext} from "../context/AuthContext";

function LoginModal({onClose, onForgotPassword, onRegister}) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const { login } = useContext(AuthContext);

    useEffect(() => {
        const onEsc = (e) => e.key === "Escape" && onClose();
        document.addEventListener("keydown", onEsc);
        return () => document.removeEventListener("keydown", onEsc);
    }, [onClose]);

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
                const data = await responce.json();
                localStorage.setItem("userEmail", data.email);
                toast.success(`Successfully logged in! Welcome back, ${data.email}`, {
                    position: "top-center"
                });
                setEmail("");
                setPassword("")
                login(data);
                onClose();
            } else {
                toast.error('Invalid email or password. Please try again.', {
                    position: "top-center"
                });
            }
        } catch (error) {
            console.error("Error during login:", error);
            toast.error("Server error. Check your internet connection.", {
                position: "top-center"
            });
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
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="off"/>

                    <div className="password-label-row">
                        <label>Password</label>
                        <span className="forgot-password" onClick={onForgotPassword}> Forgot password?</span>
                    </div>
                    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required autoComplete="new-password"/>
                    <button
                        type="submit"
                        className="submit-btn"
                    >
                        Login
                    </button>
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