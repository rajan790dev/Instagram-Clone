import React, { useContext } from 'react'
import { AuthContext } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({children}) => {
  const {authUser} = useContext(AuthContext)
    if (!authUser) {
    return <Navigate to="/login" replace />;
  }
  return children;

}

export default ProtectedRoute