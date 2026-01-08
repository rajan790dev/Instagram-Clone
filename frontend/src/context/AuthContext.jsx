import { createContext, useEffect, useState } from "react";
import axios from "axios";

const backendUrl = import.meta.env.VITE_BACKEND_URL;
axios.defaults.baseURL = backendUrl;
export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [authUser, setAuthUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("instaToken"));
  const [checkLoading, setCheckLoading] = useState(false)
  useEffect(() => {
    setCheckLoading(true)
    if (token) {
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    } else {
      delete axios.defaults.headers.common["Authorization"];
    }
    checkAuth();
  }, [token]);

  const checkAuth = async () => {
    try {
      const { data } = await axios.get("/api/auth/check");
      if (data.success) {
        setAuthUser(data.user);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setCheckLoading(false);
    }
  };

  const SignUp = async (user) => {
    try {
      const { data } = await axios.post("/api/auth/signup", { user });

      if (data.success) {
        setAuthUser(data.userData);
        setToken(data.token);
        localStorage.setItem("instaToken", data.token);
      } else {
        console.log(data.message);
      }
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  const Login = async (user) => {
    try {
      const { data } = await axios.post("/api/auth/login", { user });

      if (data.success) {
        setAuthUser(data.user)
        setToken(data.token);
        localStorage.setItem("instaToken", data.token);
      }
      else {
        console.log(data.message)
        return data;
      }
    } catch (error) {
      console.log(error);
      return error;
    }

  }
  const logout = () => {
    setAuthUser(null)
    setToken(null)
    localStorage.removeItem('instaToken');
  }
  const value = {
    authUser,
    SignUp,
    Login, checkLoading, logout

  }
  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}