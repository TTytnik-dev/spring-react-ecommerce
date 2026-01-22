import React, { useState } from 'react';
import '../styles/NavBar.css';
import MainLogo from '../assets/MainLogo.png';
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from '../context/AuthContext';
import { useContext } from 'react';

function NavBar({ onLogin, showCart = false }) {
    const navigate = useNavigate();
    const { user } = useContext(AuthContext);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const closeMenu = () => {
        setIsMenuOpen(false);
    };
    const handleProfileClick = () => {
        if (user) {
            navigate('/profile');
        } else {
            onLogin();
        }
    };

    return (
        <nav className="navbar">
            <div className="navbar-left">
                <img src={MainLogo} alt="Main logo" className="navbar-logo" onClick={() => { navigate('/'); closeMenu(); }} />
                <span className="navbar-title">SafeGuard Store</span>
            </div>

            <div className={`hamburger ${isMenuOpen ? 'active' : ''}`} onClick={toggleMenu}>
                <span className="bar"></span>
                <span className="bar"></span>
                <span className="bar"></span>
            </div>

            <div className={`navbar-right ${isMenuOpen ? 'active' : ''}`}>
                <Link to="/" onClick={closeMenu}>Home</Link>
                <Link to="/products" onClick={closeMenu}>Products</Link>
                <Link to="/lawinfo" onClick={closeMenu}>Law Info</Link>
                <Link to="/contacts" onClick={closeMenu}>Contacts</Link>
                <Link to="/faq" onClick={closeMenu}>FAQ</Link>
                <Link to="/blog" onClick={closeMenu}>Blog</Link>

                <div className="nav-actions">
                    {user ? (
                        <span onClick={() => navigate('/profile')} className="login">👤 {user.email.split('@')[0]}</span>
                    ) : (
                        <span onClick={() => { onLogin(); closeMenu(); }} className="login">👤 Sign in</span>
                    )}
                    {/*{showCart && (*/}
                    {/*    <span onClick={() => { navigate('/cart'); closeMenu(); }} className="cart">🛒</span>*/}
                    {/*)}*/}
                </div>
            </div>
        </nav>
    );
}

export default NavBar;