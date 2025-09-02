import React, {useEffect, useState} from "react";
import NavBar from "./components/NavBar";
import {Home, Products, Blog, FAQ, Contacts, LawInfo, LoginModal, ResetPasswordModal, RegistrationModal, ResetPasswordForm} from './components/pages';


function App() {
    const [view, setView] = useState('home');
    const [authView, setAuthView] = useState("login");

    const [tokenFromUrl, setTokenFromUrl] = useState(null);

    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const token = params.get("token");
        if (token) {
            setView("profile");
            setAuthView("resetPassword");
            setTokenFromUrl(token);
        }
    }, []);

    const handleCloseLogin = () => {
        setView('home');
        setAuthView("login");
        setTokenFromUrl(null);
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
                    onForgotPassword={() => setAuthView("resetEmail")}
                    onRegister={() => setAuthView("register")}
                />
            )}

            {view === "profile" && authView === "resetEmail" && (
                <ResetPasswordModal
                    onClose={handleCloseLogin}
                    onBackToLogin={() => setAuthView("login")}
                />
            )}

            {view === "profile" && authView === "resetPassword" && tokenFromUrl && (
                <ResetPasswordForm
                    token={tokenFromUrl}
                    onClose={handleCloseLogin}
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