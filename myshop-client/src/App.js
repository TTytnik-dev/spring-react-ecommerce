import React, {useState} from "react";
import NavBar from "./components/NavBar";
import {Home, Products, Blog, FAQ, Contacts, LawInfo, LoginModal, ResetPasswordModal, RegistrationModal,ResetPasswordPage} from './components/pages';
import { Routes, Route } from "react-router-dom";


function App() {
    const [showAuth, setShowAuth] = useState(false);
    const [authView, setAuthView] = useState("login");
    const handleCloseLogin = () => {
        setShowAuth(false);
        setAuthView("login");
    };

    return (

        <div>
            <NavBar onLogin={() => setShowAuth(true)} />

                <Routes>

                    <Route path="/" element={<Home />} />
                    <Route path="/products" element={<Products />} />
                    <Route path="/blog" element={<Blog />} />
                    <Route path="/faq" element={<FAQ />} />
                    <Route path="/contacts" element={<Contacts />} />
                    <Route path="/lawinfo" element={<LawInfo />} />
                    <Route path="/reset-password" element={<ResetPasswordPage />} />
                </Routes>


            {showAuth   && authView === "login" &&  (
                <LoginModal
                    onClose={handleCloseLogin}
                    onForgotPassword={() => setAuthView("reset")}
                    onRegister={() => setAuthView("register")}
                />
            )}
            {showAuth && authView === "reset" && (
                <ResetPasswordModal
                    onClose={handleCloseLogin}
                    onBackToLogin={() => setAuthView("login")}
                />
            )}
            {showAuth && authView === "register" && (
                <RegistrationModal
                    onClose={handleCloseLogin}
                    onBackToLogin={() => setAuthView("login")}
                    />
            )}
        </div>
    );
}

export default App;