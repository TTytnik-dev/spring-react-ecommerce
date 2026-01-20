import React, { useState } from "react";
import "../styles/Contacts.css";
import { toast } from 'react-toastify';

function Contacts() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch("http://localhost:8080/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                toast.success("🚀 Message sent successfully!", { theme: "dark" });
                setFormData({ name: "", email: "", message: "" });
            } else {
                toast.error("❌ Something went wrong...");
            }
        } catch (error) {
            toast.error("Backend is not responding.");
        }
    };

    return (
        <div className="contacts-page">
            <div className="contacts-wrapper">

                <div className="contacts-info-section">
                    <h2 className="info-title">Get in Touch</h2>
                    <p className="info-subtitle">
                        Have questions about our products or legal regulations?
                        Our team is here to help you stay safe.
                    </p>

                    <div className="contact-details">
                        <div className="detail-item">
                            <span className="detail-icon">📞</span>
                            <div>
                                <h4>Phone</h4>
                                <p>+X (XX) XXX-XXXX</p>
                            </div>
                        </div>
                        <div className="detail-item">
                            <span className="detail-icon">✉️</span>
                            <div>
                                <h4>Email</h4>
                                <p>contact@SafeGuardStore.com</p>
                            </div>
                        </div>
                        <div className="detail-item">
                            <span className="detail-icon">🛡️</span>
                            <div>
                                <h4>Support</h4>
                                <p>24/7 Safety Consultation</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="contacts-form-section">
                    <form className="contacts-form" onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label>Name</label>
                            <input
                                type="text"
                                name="name"
                                placeholder="Enter your name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>Email</label>
                            <input
                                type="email"
                                name="email"
                                placeholder="Enter your email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>Message</label>
                            <textarea
                                name="message"
                                placeholder="How can we help you?"
                                rows="4"
                                value={formData.message}
                                onChange={handleChange}
                                required
                            ></textarea>
                        </div>
                        <button type="submit" className="submit-btn">Send Message</button>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default Contacts;