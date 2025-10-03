import '../styles/NavBar.css';
import MainLogo from '../assets/MainLogo.png';
import { Link, useNavigate } from "react-router-dom";

function NavBar({onLogin, showCart = false }) {
    const navigate = useNavigate();
    return (
        <nav className="navbar">
            <div className="navbar-left" >
                <img src={MainLogo} alt="Main logo" className="navbar-logo"   onClick={() => navigate('/')} />
                <span className="navbar-title">SafeGuard Store</span>
            </div>

            <div className="navbar-right">
                <Link to="/">Home</Link>
                <Link to="/products">Products</Link>
                <Link to="/lawinfo">Law Info</Link>
                <Link to="/contacts">Contacts</Link>
                <Link to="/faq">FAQ</Link>
                <Link to="/blog">Blog</Link>
                <span onClick={onLogin} className="login">👤 Sign in</span>
                {showCart && (
                    <span onClick={() => navigate('/cart')} className="cart">🛒</span>
                )}
            </div>
        </nav>
    )
}
export default NavBar;
