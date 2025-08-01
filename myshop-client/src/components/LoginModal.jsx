import React from "react";
import '../styles/LoginModal.css'

function LoginModal({onClose,onForgotPassword}) {
    const handleOverlayClick = (e) => {

        if (e.target === e.currentTarget) {
            onClose();
        }
    };
    return (

        <div className="modal-overlay" onClick={handleOverlayClick}>
            <div className="modal-contents">
                <div className="modal-header">
                    <button className="close-btn" onClick={onClose} aria-label="Close">✖</button>
                    <h2 className="modal-title">Login</h2>
                </div>
                <form>
                    <label>Email Address</label>
                    <input type="email" required/>

                    <div className="password-label-row">
                        <label>Password</label>
                        <span className="forgot-password" onClick={onForgotPassword}> Forgot password?</span>
                    </div>
                    <input type="password" required/>
                    <button className="submit-btn" onClick={onClose}>Login</button>
                </form>
            </div>
        </div>
    );
}

export default LoginModal;