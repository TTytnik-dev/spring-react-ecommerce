import React from "react";
import '../styles/ResetPasswordModal.css'
import './LoginModal'
import {LoginModal} from "./pages";
import { useState, useEffect } from "react";
import { toast } from 'react-toastify';

function ResetPasswordModal({onClose,onBackToLogin}) {
    const [email, setEmail] = useState("");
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
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch("http://localhost:8080/api/auth/forgot-password", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email }),
            });
            const text = await res.text();

            if (res.ok) {
                toast.info("Check your email for reset instructions 📧");
                onClose();
            } else {
                toast.error("Error: " + text);
            }
        } catch (err) {
            console.error(err);
            toast.error("Connection lost. Check your internet.");
        }
    };

    return (
        <div className="reset-overlay" onClick={handleOverlayClick} role="dialog" aria-modal="true">
            <div className="reset-contents" onClick={(e) => e.stopPropagation()}>
                <div className="reset-modal-header">
                    <button className="reset-close-btn" onClick={onClose} aria-label="Close">✖</button>
                    <h2 className="reset-modal-title">Forgotten password</h2>
                </div>
                    <label className="enter-label">Please enter your email address</label>
                <form name="reset-password-form" onSubmit={handleSubmit}>
                    <label>Email</label>
                    <input type="email" required value={email}
                           onChange={(e) => setEmail(e.target.value)}/>

                    <div className="reset-buttons">
                        <button type="submit" className="reset-submit-btn">Send</button>
                        <button type="button" button className="reset-back-btn" onClick={onBackToLogin}>Back</button>
                    </div>
                </form>
            </div>
        </div>
    );
}
export  default ResetPasswordModal;