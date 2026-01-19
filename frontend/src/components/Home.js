import React from "react";
import "../styles/Home.css";
import HomePhp from '../assets/HomePhp.png';
import { useNavigate } from "react-router-dom";

function Home() {
    const navigate = useNavigate();
    return (
        <div className="home">

            <section className="banner">
                <img
                    src={HomePhp}
                    alt="Banner"
                    className="banner-img"
                />
                <button className="shop-btn"  onClick={() => navigate('/products')}>Shop Now</button>
            </section>

            <section className="products">
                <h3>Popular Self-Defense Products</h3>
                <div className="product-grid">
                    <div className="product-card">
                        {/*<img src="/images/alarm.jpg" alt="Personal Alarm" />*/}
                        <h4>Personal Alarm Keychain</h4>
                        <p className="price">$14.99</p>
                        <button className="cart-btn">Add to Cart</button>
                    </div>
                    <div className="product-card">
                        {/*<img src="/images/spray.jpg" alt="Pepper Spray" />*/}
                        <h4>Pepper Spray</h4>
                        <p className="price">$19.99</p>
                        <button className="cart-btn">Add to Cart</button>
                    </div>
                    <div className="product-card">
                        {/*<img src="/images/stun.jpg" alt="Stun Gun" />*/}
                        <h4>Stun Gun with Flashlight</h4>
                        <p className="price">$29.99</p>
                        <button className="cart-btn">Add to Cart</button>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default Home;
