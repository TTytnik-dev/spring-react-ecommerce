import React,{useState} from "react";
import NavBar from "./components/NavBar";
import { Home, Products, Blog, FAQ, Contacts, LawInfo, } from './components/pages';

function App() {
    const [view, setView] = useState('home');
    return (
        <div>
            <NavBar onNavigate={setView} />

            {view === "products" && <Products />}
            {view === "home" && <Home />}
            {view === "LawInfo" && <LawInfo />}
            {view === "Contacts" && <Contacts />}
            {view === "FAQ" && <FAQ />}
            {view === "Blog" && <Blog />}
        </div>
    );
}

export default App;
