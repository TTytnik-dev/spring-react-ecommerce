import '../styles/RegistrationModal.css'
import React, {useContext, useEffect, useState} from "react";
import { toast } from 'react-toastify';
import {AuthContext} from "../context/AuthContext";


function RegistrationModal({onClose,onBackToLogin}) {
    const { login } = useContext(AuthContext);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const[phoneNumber, setPhoneNumber] = useState('');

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

    const handleRegister = async (e) => {
        e.preventDefault();

        if (password !== confirmPassword) {
            toast.warning("Passwords do not match!");
            return;
        }


        try {
            const response = await fetch("http://localhost:8080/api/auth/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email: email,
                    password: password,
                    phoneNumber: phoneNumber,
                })
            });

            if (response.ok) {
                toast.success("Welcome! Registration successful. Check your email 🛡️");
                setEmail("");
                setPassword("");
                setConfirmPassword("");
                setPhoneNumber("");
                const data = await response.json();
                login(data);
                onClose();
            } else {
                toast.error("Registration failed. Email might be taken.");
            }
        }catch(error) {
            console.error("Error during registration:", error);
            toast.error("Server error. Please try again later.");
        }


    };

    return (
        <div className="registration-overlay" onClick={handleOverlayClick}>
            <div className="registration-contents">
                <div className="registration-modal-header">
                    <button className="close-btn" onClick={onClose} aria-label="Close">✖</button>
                    <h2 className="registration-modal-title">Registration </h2>
                </div>
                <form name="registration-password-form" onSubmit={handleRegister}  autoComplete="off" >
                    <label>Email:</label>
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required   autoComplete="off" />

                    <label>Password:</label>
                    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required autoComplete="new-password" />

                    <label>Confirm password:</label>
                    <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required autoComplete="new-password"  />

                    <label>Phone No:</label>
                    <input type="tel" value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} required autoComplete="off"/>


                    <div className="registration-buttons">
                        <button
                            type="submit"
                            className="registration-submit-btn"
                        >
                            Save
                        </button>
                        <button
                            type="button"
                            className="registration-back-btn"
                            onClick={onBackToLogin}
                        >
                            Back
                        </button>
                    </div>
                </form>
            </div>
        </div>


    )
}
export default RegistrationModal;