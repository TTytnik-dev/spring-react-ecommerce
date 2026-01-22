import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';
import { toast } from 'react-toastify';
import Swal from 'sweetalert2';
import '../styles/Products.css';

const CATEGORIES = [
    "Sprays",
    "Electric Devices",
    "Impact & Tactical Pens",
    "Tactical Lights & Strobe",
    "Alarms",
    "Telescopic Batons"
];

const Toast = Swal.mixin({
    background: '#151a23',
    color: '#ffffff',
    confirmButtonColor: '#00ff84',
    cancelButtonColor: '#d33',
    customClass: { popup: 'my-swal-popup' }
});

const ReviewsModal = ({ product, onClose, user, isAdmin, refreshProducts }) => {
    const [reviews, setReviews] = useState([]);
    const [newComment, setNewComment] = useState("");
    const [newRating, setNewRating] = useState(5);

    useEffect(() => {
        fetchReviews();
    }, [product.id]);

    const fetchReviews = () => {
        fetch(`http://localhost:8080/api/reviews/${product.id}`)
            .then(res => {
                if (!res.ok) throw new Error("Failed");
                return res.json();
            })
            .then(data => setReviews(data))
            .catch(err => console.error(err));
    };

    const maskEmail = (email) => {
        if (!email) return "Anonymous";
        if (user && (user.email === email || user.sub === email)) return "You";
        const parts = email.split("@");
        if (parts.length < 2) return email;
        return `${parts[0][0]}***@${parts[1]}`;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!user) return;

        const payload = {
            productId: product.id,
            email: user.email || user.sub,
            text: newComment || "",
            rating: newRating
        };

        const res = await fetch("http://localhost:8080/api/reviews/add", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
        });

        if (res.ok) {
            setNewComment("");
            fetchReviews();
            refreshProducts();
            toast.success("Review posted!");
        }
    };

    const handleDeleteReview = async (reviewId) => {
        const result = await Swal.fire({
            title: 'Delete review?',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#ff4d4d',
            background: '#151a23', color: '#fff'
        });

        if (result.isConfirmed) {
            const res = await fetch(`http://localhost:8080/api/reviews/delete/${reviewId}`, { method: "DELETE" });
            if (res.ok) {
                fetchReviews();
                refreshProducts();
                toast.success("Deleted");
            }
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
                        <p style={{textAlign:'center', color:'#888', marginTop:'20px'}}>No reviews yet.</p>
                    ) : (
                        reviews.map((rev, idx) => {
                            const isMyReview = user && (user.email === rev.userEmail || user.sub === rev.userEmail);
                            const canDelete = isAdmin || isMyReview;
                            return (
                                <div key={idx} className="review-item">
                                    <div className="review-header">
                                        <div>
                                            <strong style={{ color: isMyReview ? '#00bfff' : '#00ff84', marginRight: '10px' }}>
                                                {maskEmail(rev.userEmail)}
                                            </strong>
                                            <span style={{ color: 'gold' }}>{"⭐".repeat(rev.rating)}</span>
                                        </div>
                                        {canDelete && (
                                            <button className="delete-review-btn" onClick={() => handleDeleteReview(rev.id)}>🗑️</button>
                                        )}
                                    </div>
                                    <p className="review-text">{rev.text}</p>
                                </div>
                            );
                        })
                    )}
                </div>
                {user && (
                    <form className="add-review-form" onSubmit={handleSubmit}>
                        <div style={{ marginBottom: '10px' }}>
                            <label>Rating: </label>
                            <select value={newRating} onChange={e => setNewRating(Number(e.target.value))} style={{ background: '#0b0e14', color: 'white', padding: '5px' }}>
                                <option value="5">⭐⭐⭐⭐⭐ (5)</option>
                                <option value="4">⭐⭐⭐⭐ (4)</option>
                                <option value="3">⭐⭐⭐ (3)</option>
                                <option value="2">⭐⭐ (2)</option>
                                <option value="1">⭐ (1)</option>
                            </select>
                        </div>
                        <textarea placeholder="Optional comment..." value={newComment} onChange={e => setNewComment(e.target.value)} />
                        <button type="submit" className="submit-btn">Post Review</button>
                    </form>
                )}
            </div>
        </div>
    );
};

const ProductCard = ({ product, isAdmin, onEdit, onDelete, onOpenReviews }) => {
    const [isExpanded, setIsExpanded] = useState(false);
    const { addToCart } = useContext(CartContext);

    const handleAddToCart = () => {
        addToCart(product);
        Swal.fire({
            icon: 'success',
            title: 'Added to Cart',
            text: `${product.name} is now in your cart`,
            timer: 1000,
            showConfirmButton: false,
            background: '#151a23', color: '#fff'
        });
    };

    const renderStars = (rating) => {
        const rate = rating || 0;
        return (<span>{"⭐".repeat(Math.round(rate))} <span style={{fontSize:'12px', color:'#888'}}>({rate.toFixed(1)})</span></span>);
    };

    return (
        <div className="product-card">
            <div className="product-image-box">
                <img src={product.imageUrl || "https://via.placeholder.com/200?text=No+Image"} alt={product.name} />
            </div>

            {isAdmin && (
                <div className="admin-actions">
                    <button className="edit-btn" onClick={() => onEdit(product)}>✏️ Edit</button>
                    <button className="delete-btn" onClick={() => onDelete(product.id)}>🗑️ Delete</button>
                </div>
            )}

            <div className="product-info">
                <h3>{product.name}</h3>

                <div style={{ fontSize: '13px', color: '#888', marginBottom: '8px' }}>
                    {renderStars(product.averageRating)} | 🛒 {product.purchaseCount} sold
                </div>

                <button className="open-reviews-btn" onClick={() => onOpenReviews(product)}>
                    💬 Reviews ({product.reviewCount || 0})
                </button>

                <div className={`product-desc ${isExpanded ? 'expanded' : ''}`}>
                    {product.description}
                </div>

                <button className="read-more-btn" onClick={() => setIsExpanded(!isExpanded)}>
                    {isExpanded ? "Show Less" : "Read More"}
                </button>

                <div className="product-bottom">
                    <span className="price">${product.price}</span>
                    <button className="add-cart-btn" onClick={handleAddToCart}>
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    );
};

function Products() {
    const { user, isAdmin } = useContext(AuthContext);
    const [products, setProducts] = useState([]);
    const [filterCategory, setFilterCategory] = useState("All");
    const [priceRange, setPriceRange] = useState(300);


    const [showAddModal, setShowAddModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [reviewProduct, setReviewProduct] = useState(null);

    const [newItem, setNewItem] = useState({ name: '', price: '', category: CATEGORIES[0], description: '', image: null });
    const [editingItem, setEditingItem] = useState(null);

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const res = await fetch("http://localhost:8080/api/products");
            const data = await res.json();
            setProducts(data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleDelete = async (id) => {
        const result = await Toast.fire({
            title: 'Are you sure?',
            text: "You won't be able to revert this!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Yes, delete it!',
            cancelButtonText: 'Cancel',
            confirmButtonColor: '#ff4d4d',
            cancelButtonColor: '#4dabf7'
        });

        if (result.isConfirmed) {
            try {
                const res = await fetch(`http://localhost:8080/api/products/delete/${id}`, { method: "DELETE" });
                if (res.ok) {
                    Toast.fire('Deleted!', 'Product deleted.', 'success');
                    fetchProducts();
                } else {
                    Toast.fire('Error!', 'Failed to delete.', 'error');
                }
            } catch (err) {
                Toast.fire('Error!', 'Server connection failed.', 'error');
            }
        }
    };

    const handleEditClick = (product) => {
        setEditingItem(product);
        setShowEditModal(true);
    };

    const handleAddItem = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append("name", newItem.name);
        formData.append("price", newItem.price);
        formData.append("category", newItem.category);
        formData.append("description", newItem.description);
        if (newItem.image) formData.append("image", newItem.image);

        try {
            const res = await fetch("http://localhost:8080/api/products/add", { method: "POST", body: formData });
            if (res.ok) {
                toast.success("Product added!");
                setShowAddModal(false);
                fetchProducts();
                setNewItem({ name: '', price: '', category: CATEGORIES[0], description: '', image: null });
            } else {
                toast.error("Failed to add.");
            }
        } catch (err) {
            toast.error("Server error.");
        }
    };

    const handleUpdateItem = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append("name", editingItem.name);
        formData.append("price", editingItem.price);
        formData.append("category", editingItem.category);
        formData.append("description", editingItem.description);
        if (editingItem.newImage) formData.append("image", editingItem.newImage);

        try {
            const res = await fetch(`http://localhost:8080/api/products/update/${editingItem.id}`, { method: "POST", body: formData });
            if (res.ok) {
                toast.success("Product updated!");
                setShowEditModal(false);
                setEditingItem(null);
                fetchProducts();
            } else {
                toast.error("Failed to update.");
            }
        } catch (err) {
            toast.error("Server error.");
        }
    };

    const filteredProducts = products.filter(p => {
        const matchesCategory = filterCategory === "All" || p.category === filterCategory;
        const matchesPrice = p.price <= priceRange;
        return matchesCategory && matchesPrice;
    });

    return (
        <div className="products-page">
            <div className="products-layout">
                <aside className="filters-sidebar">
                    <h3>Filters</h3>
                    <div className="filter-group">
                        <h4>Categories</h4>
                        <label className="filter-radio">
                            <input type="radio" name="cat" checked={filterCategory === "All"} onChange={() => setFilterCategory("All")} />
                            All Products
                        </label>
                        {CATEGORIES.map(cat => (
                            <label key={cat} className="filter-radio">
                                <input type="radio" name="cat" checked={filterCategory === cat} onChange={() => setFilterCategory(cat)} />
                                {cat}
                            </label>
                        ))}
                    </div>
                    <div className="filter-group">
                        <h4>Price Range: ${priceRange}</h4>
                        <input type="range" min="0" max="300" value={priceRange} onChange={(e) => setPriceRange(e.target.value)} />
                    </div>
                </aside>

                <main className="products-grid-container">
                    <div className="products-header">
                        <h2>{filterCategory} ({filteredProducts.length})</h2>
                        {isAdmin && (
                            <button className="admin-add-btn" onClick={() => setShowAddModal(true)}>
                                + Add New Product
                            </button>
                        )}
                    </div>

                    <div className="products-grid">
                        {filteredProducts.map(product => (
                            <ProductCard
                                key={product.id}
                                product={product}
                                isAdmin={isAdmin}
                                onEdit={handleEditClick}
                                onDelete={handleDelete}
                                onOpenReviews={(p) => setReviewProduct(p)}
                            />
                        ))}
                    </div>
                </main>
            </div>

            {showAddModal && (
                <div className="modal-overlay">
                    <div className="modal-contents admin-modal">
                        <div className="modal-header">
                            <h2>Add Product</h2>
                            <button className="close-btn" onClick={() => setShowAddModal(false)}>✖</button>
                        </div>
                        <form onSubmit={handleAddItem}>
                            <label>Name</label>
                            <input type="text" onChange={e => setNewItem({...newItem, name: e.target.value})} required />
                            <label>Category</label>
                            <select onChange={e => setNewItem({...newItem, category: e.target.value})}>
                                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                            </select>
                            <label>Price</label>
                            <input type="number" onChange={e => setNewItem({...newItem, price: e.target.value})} required />
                            <label>Description</label>
                            <textarea onChange={e => setNewItem({...newItem, description: e.target.value})} required />
                            <label>Image</label>
                            <input type="file" onChange={e => setNewItem({...newItem, image: e.target.files[0]})} required />
                            <button type="submit" className="submit-btn">Upload Product</button>
                        </form>
                    </div>
                </div>
            )}

            {showEditModal && editingItem && (
                <div className="modal-overlay">
                    <div className="modal-contents admin-modal">
                        <div className="modal-header">
                            <h2>Edit Product</h2>
                            <button className="close-btn" onClick={() => setShowEditModal(false)}>✖</button>
                        </div>
                        <form onSubmit={handleUpdateItem}>
                            <label>Name</label>
                            <input
                                type="text"
                                value={editingItem.name}
                                onChange={e => setEditingItem({...editingItem, name: e.target.value})}
                                required
                            />
                            <label>Category</label>
                            <select
                                value={editingItem.category}
                                onChange={e => setEditingItem({...editingItem, category: e.target.value})}
                            >
                                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                            </select>
                            <label>Price</label>
                            <input
                                type="number"
                                value={editingItem.price}
                                onChange={e => setEditingItem({...editingItem, price: e.target.value})}
                                required
                            />
                            <label>Description</label>
                            <textarea
                                value={editingItem.description}
                                onChange={e => setEditingItem({...editingItem, description: e.target.value})}
                                required
                            />
                            <label>New Image (Optional)</label>
                            <input
                                type="file"
                                onChange={e => setEditingItem({...editingItem, newImage: e.target.files[0]})}
                            />
                            <button type="submit" className="submit-btn" style={{background: '#eebb00', color: 'black'}}>
                                Save Changes
                            </button>
                        </form>
                    </div>
                </div>
            )}

            {reviewProduct && (
                <ReviewsModal
                    product={reviewProduct}
                    user={user}
                    isAdmin={isAdmin}
                    onClose={() => setReviewProduct(null)}
                    refreshProducts={fetchProducts}
                />
            )}
        </div>
    );
}

export default Products;