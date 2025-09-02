import React, {useState} from "react";
import NavBar from "./components/NavBar";
import {Home, Products, Blog, FAQ, Contacts, LawInfo, LoginModal, ResetPasswordModal, RegistrationModal} from './components/pages';

function App() {
    const [view, setView] = useState('home');
    const [authView, setAuthView] = useState("login");
    const handleCloseLogin = () => {
        setView('home');
        setAuthView("login");
    };

    return (
        <div>
            <NavBar onNavigate={setView}/>

            {view === "products" && <Products/>}
            {view === "home" && <Home/>}
            {view === "LawInfo" && <LawInfo/>}
            {view === "Contacts" && <Contacts/>}
            {view === "FAQ" && <FAQ/>}
            {view === "Blog" && <Blog/>}
            {view === "profile" && authView === "login" && (
                <LoginModal
                    onClose={handleCloseLogin}
                    onForgotPassword={() => setAuthView("reset")}
                    onRegister={() => setAuthView("register")}
                />
            )}
            {view === "profile" && authView === "reset" && (
                <ResetPasswordModal
                    onClose={handleCloseLogin}
                    onBackToLogin={() => setAuthView("login")}
                />
            )}
            {view === "profile" && authView === "register" && (
                <RegistrationModal
                    onClose={handleCloseLogin}
                    onBackToLogin={() => setAuthView("login")}
                    />
            )}


            {view === "cart" && 'XA'}
        </div>
    );
}

export default App;