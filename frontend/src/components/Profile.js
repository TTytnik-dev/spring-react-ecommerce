import React, { useContext, useState, useRef, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import '../styles/Profile.css';

function Profile() {
    const { user, login, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const [isEditing, setIsEditing] = useState(false);

    const [orders, setOrders] = useState([]);

    const accountRef = useRef(null);
    const shippingRef = useRef(null);
    const orderRef = useRef(null);

    const initialData = {
        name: user?.name || "",
        phoneNumber: user?.phone || "",
        email: user?.email || "",
        street: user?.street || "",
        houseNumber: user?.houseNumber || "",
        city: user?.city || "",
        country: user?.country || "",
        psc: user?.psc || ""
    };

    const [formData, setFormData] = useState(initialData);

    useEffect(() => {
        if (user) {
            setFormData({
                name: user.name || "",
                phoneNumber: user.phone || user.phoneNumber || "",
                email: user.email || user.sub || "",
                street: user.street || "",
                houseNumber: user.houseNumber || "",
                city: user.city || "",
                country: user.country || "",
                psc: user.psc || ""
            });

            const userEmail = user.email || user.sub;
            if (userEmail) {
                fetch(`http://localhost:8080/api/orders/user/${userEmail}`)
                    .then(res => res.json())
                    .then(data => setOrders(data))
                    .catch(err => console.error("Error loading orders:", err));
            }
        }
    }, [user]);


    if (!user) return <div className="profile-loading">Please log in...</div>;

    const scrollToSection = (ref) => {
        ref.current?.scrollIntoView({ behavior: 'smooth' });
    };

    const handleCancel = () => {
        setFormData(initialData);
        setIsEditing(false);
    };

    const handleLogout = () => {
        logout();
        navigate('/');
        toast.info("Logged out successfully.");
    };

    const handleSave = async () => {
        try {
            const response = await fetch("http://localhost:8080/api/auth/update", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData)
            });

            if (response.ok) {
                const updatedData = await response.json();

                login({
                    ...user,
                    name: updatedData.name,
                    phone: updatedData.phoneNumber,
                    street: updatedData.street,
                    houseNumber: updatedData.houseNumber,
                    city: updatedData.city,
                    country: updatedData.country,
                    psc: updatedData.psc
                });

                toast.success("Changes saved successfully! 🛡️");
                setIsEditing(false);
            } else {
                toast.error("Server error: Failed to save.");
            }
        } catch (error) {
            console.error("Save error:", error);
            toast.error("Connection lost. Is the backend running?");
        }
    };

    const formatDate = (dateString) => {
        if(!dateString) return "";
        return new Date(dateString).toLocaleDateString() + " " + new Date(dateString).toLocaleTimeString();
    };

    return (
        <div className="profile-page">
            <div className="profile-wrapper">
                <div className="profile-sidebar">
                    <div className="profile-user-info">
                        <div className="profile-avatar">👤</div>
                        <h3 className="profile-username-text">{user.name || "User"}</h3>
                        <span className="profile-role-badge">{user.role || "USER"}</span>
                    </div>
                    <nav className="profile-nav">
                        <button className="side-btn" onClick={() => scrollToSection(accountRef)}>Account Info</button>
                        <button className="side-btn" onClick={() => scrollToSection(shippingRef)}>Shipping Address</button>
                        <button className="side-btn" onClick={() => scrollToSection(orderRef)}>Order History</button>
                    </nav>
                    <button onClick={handleLogout} className="profile-logout-btn">Log Out</button>
                </div>

                <div className="profile-main">
                    <section ref={accountRef}>
                        <h2 className="section-title">Account Information</h2>
                        <div className="info-grid">
                            <div className="info-group">
                                <label>Full Name</label>
                                <input
                                    type="text"
                                    value={formData.name}
                                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                                    disabled={!isEditing}
                                />
                            </div>
                            <div className="info-group">
                                <label>Email Address</label>
                                <input type="email" value={formData.email} disabled className="disabled-input" />
                            </div>
                            <div className="info-group">
                                <label>Phone Number</label>
                                <input
                                    type="text"
                                    value={formData.phoneNumber}
                                    onChange={(e) => setFormData({...formData, phoneNumber: e.target.value})}
                                    disabled={!isEditing}
                                />
                            </div>
                        </div>
                    </section>

                    <section ref={shippingRef} className="shipping-section">
                        <h2 className="section-title">Shipping Address</h2>
                        <div className="address-grid">
                            <div className="info-group">
                                <label>Street</label>
                                <input type="text" value={formData.street} onChange={(e) => setFormData({...formData, street: e.target.value})} disabled={!isEditing} />
                            </div>
                            <div className="info-group">
                                <label>House No.</label>
                                <input type="text" value={formData.houseNumber} onChange={(e) => setFormData({...formData, houseNumber: e.target.value})} disabled={!isEditing} />
                            </div>
                            <div className="info-group">
                                <label>City</label>
                                <input type="text" value={formData.city} onChange={(e) => setFormData({...formData, city: e.target.value})} disabled={!isEditing} />
                            </div>
                            <div className="info-group">
                                <label>PSC (ZIP)</label>
                                <input type="text" value={formData.psc} onChange={(e) => setFormData({...formData, psc: e.target.value})} disabled={!isEditing} />
                            </div>
                            <div className="info-group full-width">
                                <label>Country</label>
                                <input type="text" value={formData.country} onChange={(e) => setFormData({...formData, country: e.target.value})} disabled={!isEditing} />
                            </div>
                        </div>
                    </section>

                    <div className="profile-actions">
                        {isEditing ? (
                            <>
                                <button className="save-btn" onClick={handleSave}>Confirm Changes</button>
                                <button className="cancel-btn" onClick={handleCancel}>Cancel</button>
                            </>
                        ) : (
                            <button className="edit-btn" onClick={() => setIsEditing(true)}>Edit Profile</button>
                        )}
                    </div>

                    <section ref={orderRef} className="orders-section">
                        <h2 className="section-title">Order History</h2>
                        {orders.length === 0 ? (
                            <div className="empty-state">No orders found.</div>
                        ) : (
                            <div className="orders-list">
                                {orders.map(order => (
                                    <div key={order.id} style={{
                                        background: 'rgba(255,255,255,0.05)',
                                        borderRadius: '10px',
                                        padding: '15px',
                                        marginBottom: '15px',
                                        border: '1px solid #333',
                                        color: 'white'
                                    }}>
                                        <div style={{display:'flex', justifyContent:'space-between', borderBottom:'1px solid #444', paddingBottom:'10px', marginBottom:'10px'}}>
                                            <div>
                                                <strong style={{color: '#00ff84'}}>Order #{order.id}</strong>
                                                <div style={{fontSize: '12px', color: '#888'}}>{formatDate(order.date)}</div>
                                            </div>
                                            <div style={{textAlign: 'right'}}>
                                                <div style={{fontWeight: 'bold', fontSize:'16px'}}>${order.totalPrice}</div>
                                                <div style={{fontSize: '13px', color: '#00bfff'}}>{order.status}</div>
                                            </div>
                                        </div>

                                        <div className="order-items">
                                            {order.items.map((item, idx) => (
                                                <div key={idx} style={{display:'flex', justifyContent:'space-between', fontSize:'14px', marginBottom:'5px'}}>
                                                    <span>{item.productName} <span style={{color:'#888'}}>x{item.quantity}</span></span>
                                                    <span>${item.price}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </section>
                </div>
            </div>
        </div>
    );
}

export default Profile;