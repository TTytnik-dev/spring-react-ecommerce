import '../styles/NavBar.css';
import MainLogo from '../assets/MainLogo.png';


function NavBar({onNavigate}){
    return(
        <nav className= "navbar">
            <div className="navbar-left">
                <img src={MainLogo} alt="Main logo" className="navbar-logo" onClick={() => onNavigate('home')} />
            </div>

            <div className = "navbar-center">
            <span onClick={() => onNavigate('home')}>Home</span> {' '}
            <span onClick={() => onNavigate('products')}>Catalog</span>  {' '}
            <span onClick={() => onNavigate('LawInfo')}>Is It Legal?</span> {' '}
            <span onClick={() => onNavigate('Contacts')}>Contacts</span> {' '}
            <span onClick={()=> onNavigate('FAQ')}>FAQ</span> {' '}
            <span onClick={()=> onNavigate('Blog')}>Blog</span> {' '}
            </div>

            <div className="navbar-right">
                <span onClick={() => onNavigate('profile')} title="Profile">👤 Sign in | </span>
                <span onClick={() => onNavigate('cart')} title="Cart">🛒</span>
            </div>

        </nav>
    )
}
export default NavBar;