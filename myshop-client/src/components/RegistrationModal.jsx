import '../styles/RegistrationModal.css'
import React from "react";


function RegistrationModal({onClose,onBackToLogin}) {
    const handleOverlayClick = (e) => {
        if (e.target === e.currentTarget) {
            onClose();
        }
    };
    return (
        <div className="registration-overlay" onClick={handleOverlayClick}>
            <div className="registration-contents">
                <div className="registration-modal-header">
                    <button className="close-btn" onClick={onClose} aria-label="Close">✖</button>
                    <h2 className="registration-modal-title">Registration </h2>
                </div>
                <form name="registration-password-form">
                    <label>Email:</label>
                    <input type="email" required/>

                    <label>Password:</label>
                    <input type="password" required/>

                    <label>Confirm password:</label>
                    <input type="password" required/>

                    <label>Phone No:</label>
                    <input type="tel" required/>


                    <div className="registration-buttons">
                        <button className="registration-submit-btn" onClick={onClose}>Save</button>
                        <button className="registration-back-btn" onClick={onBackToLogin}>Back</button>
                    </div>
                </form>
            </div>
        </div>


    )
}
export default RegistrationModal;