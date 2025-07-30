import '../styles/NavBar.css';

function NavBar({onNavigate}){
    return(
        <nav>
            <span onClick={() => onNavigate('home')}>Home</span> {' '}
            <span onClick={() => onNavigate('products')}>Catalog</span>  {' '}
            <span onClick={() => onNavigate('LawInfo')}>Is It Legal?</span> {' '}
            <span onClick={() => onNavigate('Contacts')}>Contacts</span> {' '}
            <span onClick={()=> onNavigate('FAQ')}>FAQ</span> {' '}
            <span onClick={()=> onNavigate('Blog')}>Blog</span> {' '}
        </nav>
    )
}
export default NavBar;