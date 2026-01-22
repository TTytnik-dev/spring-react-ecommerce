import React, {useState} from "react";
import NavBar from "./components/NavBar";
import {Home, Products, Blog, FAQ, Contacts, LawInfo, LoginModal, ResetPasswordModal, RegistrationModal,ResetPasswordForm} from './components/pages';
import { Routes, Route, useLocation, useSearchParams, useNavigate } from "react-router-dom";
import { AuthProvider } from './context/AuthContext';
import Cart from './components/Cart';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Profile from "./components/Profile";

function App() {
    const [showAuth, setShowAuth] = useState(false);
    const [authView, setAuthView] = useState("login");
    const handleCloseLogin = () => {
        setShowAuth(false);
        setAuthView("login");
    };

    const location = useLocation();
    const [params] = useSearchParams();
    const token = params.get("token");
    const navigate = useNavigate();

    const closeResetModal = () => {
        navigate("/");
    };

    return (
        <AuthProvider>
            <NavBar onLogin={() => setShowAuth(true)} />
                <NavBar onLogin={() => setShowAuth(true)} />
                <Routes>
                    <Route path="/profile" element={<Profile />} />
                    <Route path="/" element={<Home />} />
                    <Route path="/products" element={<Products />} />
                    <Route path="/blog" element={<Blog />} />
                    <Route path="/faq" element={<FAQ />} />
                    <Route path="/contacts" element={<Contacts />} />
                    <Route path="/lawinfo" element={<LawInfo />} />
                    <Route path="/reset-password" element={<Home />} />
                    <Route path="/cart" element={<Cart />} />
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
            {location.pathname === "/reset-password" && token && (
                <ResetPasswordForm token={token} onClose={closeResetModal} />
            )}

            <ToastContainer
                position="top-center"
                autoClose={3000}
                theme="dark"
                pauseOnFocusLoss={false}
            />
        </AuthProvider>
    );

}

export default App;