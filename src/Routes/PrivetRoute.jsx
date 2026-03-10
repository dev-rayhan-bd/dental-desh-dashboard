import React from 'react';
import { useSelector } from 'react-redux';
import { Navigate, useLocation } from 'react-router-dom';
import { selectCurrentToken } from '../redux/feature/auth/authSlice';

const PrivetRoute = ({ children }) => {
 
    const token = useSelector(selectCurrentToken);
    const location = useLocation();

    if (token) {
        return children;
    }

    return <Navigate to="/auth/login" state={{ from: location }} replace />;
};

export default PrivetRoute;