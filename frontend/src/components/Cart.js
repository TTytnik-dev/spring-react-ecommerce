import React, { useContext, useState, useEffect } from 'react';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import Swal from 'sweetalert2';
import '../styles/Cart.css';

function Cart() {
    const { cart, removeFromCart, clearCart, updateQuantity } = useContext(CartContext);

    const { user } = useContext(AuthContext);

    const [formData, setFormData] = useState({
        email: '',
        phoneNumber: '',
        street: '',
        houseNumber: '',
        city: '',
        psc: '',
        country: ''
    });

    useEffect(() => {
        if (user) {
            console.log("Автозаполнение сработало для:", user.email);
            setFormData({
                email: user.email || user.sub || '',
                phoneNumber: user.phone || user.phoneNumber || '',
                street: user.street || '',
                houseNumber: user.houseNumber || '',
                city: user.city || '',
                psc: user.psc || '',
                country: user.country || ''
            });
        }
    }, [user]);

    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (cart.length === 0) {
            Swal.fire({
                icon: 'warning',
                title: 'Cart is empty',
                background: '#151a23', color: '#fff'
            });
            return;
        }

        const orderData = { ...formData, items: cart };

        try {
            Swal.fire({
                title: 'Processing...',
                didOpen: () => Swal.showLoading(),
                background: '#151a23', color: '#fff'
            });

            const res = await fetch("http://localhost:8080/api/orders/place", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(orderData)
            });

            if (res.ok) {
                Swal.fire({
                    icon: 'success',
                    title: 'Order Placed!',
                    text: `Confirmation sent to ${formData.email}`,
                    confirmButtonColor: '#00ff84',
                    background: '#151a23', color: '#fff'
                });
                clearCart();
            } else {
                Swal.fire({ icon: 'error', title: 'Error', text: 'Failed to place order.', background: '#151a23', color: '#fff' });
            }
        } catch (err) {
            Swal.fire({ icon: 'error', title: 'Network Error', background: '#151a23', color: '#fff' });
        }
    };

    const handleClearCart = () => {
        Swal.fire({
            title: 'Clear Cart?',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#ff4d4d',
            cancelButtonColor: '#4dabf7',
            background: '#151a23', color: '#fff'
        }).then((result) => {
            if (result.isConfirmed) {
                clearCart();
                Swal.fire({ title: 'Cleared!', icon: 'success', timer: 1000, showConfirmButton: false, background: '#151a23', color: '#fff' });
            }
        });
    };

    const isLoggedIn = !!user;

    return (
        <div className="cart-page">
            <div className="cart-container">
                <div className="cart-items-section">
                    <div className="cart-header-row">
                        <h2>Shopping Cart ({cart.length})</h2>
                        {cart.length > 0 && (
                            <button className="clear-cart-btn" onClick={handleClearCart}>Clear Cart 🗑️</button>
                        )}
                    </div>

                    {cart.length === 0 ? (
                        <div className="empty-cart-state"><p>Your cart is empty.</p><span style={{fontSize:'40px'}}>🛒</span></div>
                    ) : (
                        cart.map(item => (
                            <div key={item.id} className="cart-item">
                                <img src={item.imageUrl || "https://via.placeholder.com/80"} alt={item.name} />
                                <div className="item-details">
                                    <h3>{item.name}</h3>
                                    <p className="item-price">${item.price}</p>
                                </div>
                                <div className="quantity-controls">
                                    <button onClick={() => updateQuantity(item.id, -1)}>-</button>
                                    <span>{item.quantity}</span>
                                    <button onClick={() => updateQuantity(item.id, 1)}>+</button>
                                </div>
                                <div className="item-total-price">${(item.price * item.quantity).toFixed(2)}</div>
                                <button className="remove-btn" onClick={() => removeFromCart(item.id)}>✖</button>
                            </div>
                        ))
                    )}
                    {cart.length > 0 && <div className="cart-total"><h3>Total: ${totalPrice.toFixed(2)}</h3></div>}
                </div>

                <div className="checkout-section">
                    <h2>Checkout Details</h2>
                    <form onSubmit={handleSubmit} className="checkout-form-grid">
                        <div className="form-group full-width">
                            <label>Email Address</label>
                            <input
                                type="email"
                                value={formData.email}
                                onChange={e => setFormData({...formData, email: e.target.value})}
                                readOnly={isLoggedIn}
                                className={isLoggedIn ? "input-locked" : ""}
                                required
                                placeholder="example@mail.com"
                            />
                        </div>
                        <div className="form-group full-width">
                            <label>Phone Number</label>
                            <input
                                type="tel"
                                value={formData.phoneNumber}
                                onChange={e => setFormData({...formData, phoneNumber: e.target.value})}
                                required
                                placeholder="+1 234 567 890"
                            />
                        </div>
                        <div className="form-group">
                            <label>Street</label>
                            <input type="text" value={formData.street} onChange={e => setFormData({...formData, street: e.target.value})} required placeholder="Street" />
                        </div>
                        <div className="form-group">
                            <label>House No.</label>
                            <input type="text" value={formData.houseNumber} onChange={e => setFormData({...formData, houseNumber: e.target.value})} required placeholder="123" />
                        </div>
                        <div className="form-group">
                            <label>City</label>
                            <input type="text" value={formData.city} onChange={e => setFormData({...formData, city: e.target.value})} required placeholder="City" />
                        </div>
                        <div className="form-group">
                            <label>ZIP / PSC</label>
                            <input type="text" value={formData.psc} onChange={e => setFormData({...formData, psc: e.target.value})} required placeholder="ZIP" />
                        </div>
                        <div className="form-group full-width">
                            <label>Country</label>
                            <input type="text" value={formData.country} onChange={e => setFormData({...formData, country: e.target.value})} required placeholder="Country" />
                        </div>

                        <button type="submit" className="checkout-btn full-width">Confirm Order (${totalPrice.toFixed(2)})</button>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default Cart;