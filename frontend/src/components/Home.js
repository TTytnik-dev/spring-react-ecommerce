import React, { useState, useEffect, useContext } from "react";
import "../styles/Home.css";
import HomePhp from '../assets/HomePhp.png';
import { useNavigate } from "react-router-dom";
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import Swal from 'sweetalert2';
import { toast } from 'react-toastify';

const ReviewsModal = ({ product, onClose, user }) => {
    const [reviews, setReviews] = useState([]);
    const [newComment, setNewComment] = useState("");
    const [newRating, setNewRating] = useState(5);

    useEffect(() => {
        fetch(`http://localhost:8080/api/reviews/${product.id}`)
            .then(res => res.json())
            .then(data => setReviews(data))
            .catch(err => console.error(err));
    }, [product.id]);

    const maskEmail = (email) => {
        if (!email) return "Anonymous";
        if (user && (user.email === email || user.sub === email)) return "You";
        const parts = email.split("@");
        if (parts.length < 2) return email;
        return `${parts[0][0]}***@${parts[1]}`;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!user) {
            Swal.fire("Error", "Please login to leave a review", "error");
            return;
        }

        const payload = {
            productId: product.id,
            email: user.email || user.sub,
            text: newComment || "",
            rating: newRating
        };

        try {
            const res = await fetch("http://localhost:8080/api/reviews/add", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            });

            if (res.ok) {
                setNewComment("");
                const updated = await fetch(`http://localhost:8080/api/reviews/${product.id}`).then(r => r.json());
                setReviews(updated);
                toast.success("Review posted!");
            }
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="modal-overlay">
            <div className="modal-contents review-modal">
                <div className="modal-header">
                    <h2>Reviews: {product.name}</h2>
                    <button className="close-btn" onClick={onClose}>✖</button>
                </div>
                <div className="reviews-list">
                    {reviews.length === 0 ? (
                        <p style={{ textAlign: 'center', color: '#888', marginTop: '20px' }}>No reviews yet.</p>
                    ) : (
                        reviews.map((rev, idx) => (
                            <div key={idx} className="review-item">
                                <div className="review-header">
                                    <strong style={{ color: '#00ff84' }}>{maskEmail(rev.userEmail)}</strong>
                                    <span style={{ color: 'gold' }}>{"⭐".repeat(rev.rating)}</span>
                                </div>
                                <p className="review-text">{rev.text}</p>
                            </div>
                        ))
                    )}
                </div>
                {user && (
                    <form className="add-review-form" onSubmit={handleSubmit}>
                        <div style={{ marginBottom: '10px' }}>
                            <select value={newRating} onChange={e => setNewRating(Number(e.target.value))} style={{ background: '#0b0e14', color: 'white', padding: '5px', borderRadius: '5px' }}>
                                <option value="5">⭐⭐⭐⭐⭐ (5)</option>
                                <option value="4">⭐⭐⭐⭐ (4)</option>
                                <option value="3">⭐⭐⭐ (3)</option>
                                <option value="2">⭐⭐ (2)</option>
                                <option value="1">⭐ (1)</option>
                            </select>
                        </div>
                        <textarea placeholder="Write your opinion..." value={newComment} onChange={e => setNewComment(e.target.value)} style={{ width: '100%', background: '#0b0e14', color: 'white', border: '1px solid #444', borderRadius: '5px', padding: '10px' }} />
                        <button type="submit" className="submit-btn" style={{ marginTop: '10px' }}>Post Review</button>
                    </form>
                )}
            </div>
        </div>
    );
};

function Home() {
    const navigate = useNavigate();
    const { addToCart } = useContext(CartContext);
    const { user } = useContext(AuthContext);
    const [popularProducts, setPopularProducts] = useState([]);
    const [reviewProduct, setReviewProduct] = useState(null);

    useEffect(() => {
        fetch("http://localhost:8080/api/orders/popular")
            .then(res => res.json())
            .then(data => setPopularProducts(data))
            .catch(err => console.error("Error loading products:", err));
    }, [reviewProduct]);

    const handleAddToCart = (product) => {
        addToCart(product);
        Swal.fire({
            icon: 'success',
            title: 'Added!',
            text: `${product.name} is in your cart`,
            timer: 1000,
            showConfirmButton: false,
            background: '#151a23', color: '#fff'
        });
    };

    const renderStars = (rating) => {
        const rate = rating || 0;
        const starCount = Math.round(rate);
        return (
            <div className="star-rating-container" style={{ margin: '5px 0' }}>
                <span style={{ color: 'gold', fontSize: '18px' }}>{"⭐".repeat(starCount)}</span>
                <span style={{ color: '#aaa', fontSize: '14px', marginLeft: '5px' }}>({rate.toFixed(1)})</span>
            </div>
        );
    };

    return (
        <div className="home">
            <section className="banner">
                <img src={HomePhp} alt="Banner" className="banner-img" />
                <button className="shop-btn" onClick={() => navigate('/products')}>Shop Now</button>
            </section>

            <section className="products">
                <h3>Popular Self-Defense Products</h3>
                <div className="product-grid">
                    {popularProducts.length > 0 ? (
                        popularProducts.map(product => (
                            <div key={product.id} className="product-card">
                                <img
                                    src={product.imageUrl || "https://via.placeholder.com/150"}
                                    alt={product.name}
                                    onClick={() => navigate('/products')}
                                    style={{cursor: 'pointer'}}
                                />
                                <div className="product-info-block">
                                    <h4>{product.name}</h4>

                                    {renderStars(product.averageRating)}

                                    <div className="stats-row">
                                        <span>🛒 {product.purchaseCount} sold</span>
                                    </div>

                                    <button
                                        className="open-reviews-btn"
                                        onClick={() => setReviewProduct(product)}
                                    >
                                        💬 Reviews ({product.reviewCount || 0})
                                    </button>

                                    <p className="price">${product.price}</p>
                                </div>
                                <button className="cart-btn" onClick={() => handleAddToCart(product)}>Add to Cart</button>
                            </div>
                        ))
                    ) : (
                        <p style={{width: '100%', textAlign: 'center', color: 'white'}}>Loading popular products...</p>
                    )}
                </div>
            </section>

            {reviewProduct && <ReviewsModal product={reviewProduct} user={user} onClose={() => setReviewProduct(null)} />}
        </div>
    );
}

export default Home;