import React, { useEffect, useState } from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import axios from 'axios';

const ProtectedRoute = ({ isAdmin = false }) => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [userIsAdmin, setUserIsAdmin] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const checkAuth = async () => {
            try {
                const response = await axios.get(`${import.meta.env.VITE_API_URL}/usuarios/check-auth`, {
                    withCredentials: true 
                });
                
                setIsAuthenticated(true);
                setUserIsAdmin(response.data.isAdmin);

            } catch (error) {
                setIsAuthenticated(false);
            } finally {
                setIsLoading(false);
            }
        };

        checkAuth();
    }, []);

    if (isLoading) {
        return <div>Carregando...</div>; 
    }

    if (!isAuthenticated) {
        return <Navigate to="/usuarios/login" replace state={{ message: 'Você precisa estar logado para acessar esta página.' }} />;
    }

    if (isAdmin && !userIsAdmin) {
        return <Navigate to="/" replace state={{ message: 'Você não tem permissão para acessar esta página.' }} />;
    }

    return <Outlet />;
};

export default ProtectedRoute;