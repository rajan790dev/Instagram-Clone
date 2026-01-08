import React, { useContext,useEffect } from 'react'
import { Routes, Route ,useLocation} from "react-router-dom";
import Login from '../pages/Login';
import ProtectedRoute from './ProtectedRoute';
import Home from '../pages/Home';
import PublicRoute from './PublicRoute';
import Signup from '../pages/Signup';
import Splash from '../components/Splash';
import { AuthContext } from '../context/AuthContext';
import SignupOtp from '../components/SignupOtp';
const AppRoute = () => {
  const {checkLoading} = useContext(AuthContext);
  const { pathname } = useLocation();
  if(checkLoading)
  {
    return(
      <Splash/>
    )
  }
   useEffect(()=>{
        window.scrollTo({
      top: 0,
    });
    },[pathname])
  return (
   <>
      <Routes>
        <Route path='/login' element={<PublicRoute><Login/></PublicRoute>}/>
        <Route path='/signup' element={<PublicRoute><Signup/></PublicRoute>}/>
        <Route path='/signup/otp' element={<PublicRoute><SignupOtp/></PublicRoute>}/>
        <Route path='/' element={<ProtectedRoute><Home/></ProtectedRoute>}/>
        <Route path='/search' element={<ProtectedRoute><Home/></ProtectedRoute>}/>
        <Route path='/explore' element={<ProtectedRoute><Home/></ProtectedRoute>}/>
        <Route path='/reels' element={<ProtectedRoute><Home/></ProtectedRoute>}/>
        <Route path='/messages' element={<ProtectedRoute><Home/></ProtectedRoute>}/>
        <Route path='/notifications' element={<ProtectedRoute><Home/></ProtectedRoute>}/>
        <Route path='/create' element={<ProtectedRoute><Home/></ProtectedRoute>}/>
        <Route path='/profile' element={<ProtectedRoute><Home/></ProtectedRoute>}/>
      </Routes>
    </>
  )
}

export default AppRoute