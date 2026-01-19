import React, { useState } from "react";
import "../styles/Contacts.css";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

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
                toast.success("🚀 Message sent successfully!", {
                    position: "top-right",
                    autoClose: 3000,
                    theme: "dark",
                });
                setFormData({ name: "", email: "", message: "" });
            } else {
                toast.error("❌ Something went wrong...");
            }
        } catch (error) {
            console.error("Error:", error);
            alert("Backend is not responding.");
        }
    };

    return (
        <div className="contacts-page">
            <div className="contacts-card">
                <h2 className="contacts-title">Contact Us</h2>
                <div className="contacts-info">
                    <p>Phone: +X (XX) XXX-XXXX</p>
                    <p>Email: <a href="mailto:contact@SafeGuardStore.com">contact@SafeGuardStore.com</a></p>
                </div>

                <form className="contacts-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Name</label>
                        <input
                            type="text"
                            name="name"
                            placeholder="Your Name"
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
                            placeholder="Your Email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Message</label>
                        <textarea
                            name="message"
                            placeholder="Your Message"
                            rows="5"
                            value={formData.message}
                            onChange={handleChange}
                            required
                        ></textarea>
                    </div>
                    <button type="submit" className="submit-btn">Submit</button>
                </form>
            </div>
            <ToastContainer />
        </div>
    );
}

export default Contacts;