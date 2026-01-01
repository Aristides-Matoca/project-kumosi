// src/AuthContext.js
import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [user, setUser] = useState([]);
    const [isAuthenticated, setIsAuthenticated] = useState()

    const login = (userData) => {
        setUser(userData);
        setIsAuthenticated(true)
    };

    const logout = () => {
        setUser(null);
        setIsAuthenticated(false)
    };

    //const isAuthenticated = !!user;

    const contextValue = {
        user,
        login,
        logout,
        isAuthenticated,
    };

    return <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>;
}

export function useAuth() {
    return useContext(AuthContext);
}
