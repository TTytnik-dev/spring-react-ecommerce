import React, { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);

    useEffect(() => {
        const savedUser = localStorage.getItem("userData");
        if (savedUser) {
            setUser(JSON.parse(savedUser));
        }
    }, []);

    const login = (userData) => {
        const fullUserData = {
            email: userData.email,
            phone: userData.phoneNumber || userData.phone,
            name: userData.name,
            role: userData.role,
            street: userData.street,
            houseNumber: userData.houseNumber,
            city: userData.city,
            country: userData.country,
            psc: userData.psc
        };
        setUser(fullUserData);
        localStorage.setItem("userData", JSON.stringify(fullUserData));
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem("userData");
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, isAdmin: user?.role === 'ADMIN' }}>
            {children}
        </AuthContext.Provider>
    );
};