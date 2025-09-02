import React from "react";
import '../styles/LoginModal.css'

function LoginModal({onClose,onForgotPassword,onRegister}) {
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