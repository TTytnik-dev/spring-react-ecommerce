import React from "react";
import '../styles/ResetPasswordModal.css'
import './LoginModal'
import {LoginModal} from "./pages";

function ResetPasswordModal({onClose,onBackToLogin}) {
    const handleOverlayClick = (e) => {
        if (e.target === e.currentTarget) {
            onClose();
        }
    };
    return (
        <div className="reset-overlay" onClick={handleOverlayClick}>
            <div className="reset-contents">
                <div className="reset-modal-header">
                    <button className="reset-close-btn" onClick={onClose} aria-label="Close">✖</button>
                    <h2 className="reset-modal-title">Forgotten password</h2>
                </div>
                    <label>Please enter your email address</label>
                <form name="reset-password-form">
                    <label>Email</label>
                    <input type="email" required/>

                    <div className="reset-buttons">
                        <button className="reset-submit-btn" onClick={onClose}>Send</button>
                        <button className="reset-back-btn" onClick={onBackToLogin}>Back</button>
                    </div>
                </form>
            </div>
        </div>
    )
}
export  default ResetPasswordModal;