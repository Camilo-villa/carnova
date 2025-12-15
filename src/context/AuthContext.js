// src/context/AuthContext.js (CÓDIGO CORREGIDO)

import React, { createContext, useState, useEffect } from 'react';
// ⬇️ Importar la función de validación de la base de datos externa
import { validateUser } from '../data/usersDB'; 

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

    const [isLoading, setIsLoading] = useState(true);
    const [userToken, setUserToken] = useState(null);
    const [userRole, setUserRole] = useState(null);

    // ⬇️ LOGIN CORREGIDO: Usa validateUser para verificar las credenciales
    const login = (email, password) => {
        
        // 1. Llama a la función de validación del usersDB
        const result = validateUser(email, password);

        if (result.ok) {
            // 2. Si es exitoso, actualiza el estado global con el rol del usuario
            setUserToken(result.user.email); // Usamos el email como token por simplicidad
            setUserRole(result.user.role);
            return true;
        } 
        
        // 3. Si falla (contraseña incorrecta o no encontrado)
        return false;
    };

    const logout = () => {
        setUserToken(null);
        setUserRole(null);
    };

    // loading fake de 1 segundo
    useEffect(() => {
        setTimeout(() => {
            setIsLoading(false);
        }, 500);
    }, []);

    return (
        <AuthContext.Provider 
            value={{ userToken, isLoading, userRole, login, logout }}
        >
            {children}
        </AuthContext.Provider>
    );
};