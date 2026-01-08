import React, { useContext } from 'react'
import { AuthContext } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';

const PublicRoute = ({children}) => {
  const {authUser} = useContext(AuthContext)
    if (authUser) {
    return <Navigate to="/" replace />;
  }
  return children;
}

export default PublicRoute