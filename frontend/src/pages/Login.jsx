import React, { useContext, useState } from "react";
import InstagramLogo from "../assets/img/InstagramLogo";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import { AuthContext } from "../context/AuthContext";
import InstagramIcon from "../assets/svg/Login Svg/InstagramIcon";
import MetaIcon from "../assets/svg/Login Svg/MetaIcon";
import FacebookIcon from "../assets/svg/Login Svg/FacebookIcon";
import ErrorIcon from "../assets/svg/Login Svg/ErrorIcon";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [error,setError] = useState(null)
  const isLoginActive =
    formData.email.length >= 1 && formData.password.length >= 6;
  const { Login } = useContext(AuthContext);
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  const handleLogin = async () => {
    const data = await Login(formData);
    if(data.message==='Account not exist')
    {
        setError('The login information you entered is incorrect. ')
    }
  };
   
  return (
    <div className="w-full h-screen ">
      <div className="w-full h-full flex border-b border-b-[#3d4f5c]">
        <div className=" w-full h-full border-r-2 border-r-[#3d4f5c]">
          <div className="fixed left-10.5 top-10.5">
            <InstagramIcon />
          </div>
          <div className="relative w-full bg-green-500 top-55 flex items-center justify-center">
            <p
              style={{ fontFamily: "InstagramSansRegular" }}
              className="absolute text-white text-[clamp(14px,3vw,120px)] w-[65%] min-w-110 text-center font-medium leading-15 "
            >
              See everyday moments from your
              <span className="bg-[linear-gradient(90deg,#FDD074_0%,#F77F34_2%,#DD326E_50%,#D82B7E_95%,#A432B1_125%)] bg-clip-text text-transparent inline-block ml-2 font-medium">
                close friends.
              </span>
            </p>
            <img
              className="absolute w-[50%] min-w-95 top-20"
              draggable="false"
              src="https://static.cdninstagram.com/rsrc.php/v4/yD/r/nWfBjz-5_uf.png"
              alt=""
            />
          </div>
        </div>

        <div className="w-255 h-full bg-[#152127] text-white">
          <div className="w-full py-46 px-13 flex flex-col ">
            <p className="text-[18px] font-semibold">Log into Instagram</p>
            {/* <input type="color" /> */}
            {error && 
            <div className="w-full py-3 border border-[#445664] rounded-2xl flex justify-around items-center my-5 gap-3 px-3">
                <ErrorIcon/>
                <p className="font-semibold text-[16px] text-[#d8dfe6]">{error}<Link className="text-[#708dff]" to='https://www.instagram.com/accounts/password/reset/'>Find Your account and log in.</Link></p>
                </div>}
            <div className="relative w-full mt-3">
              <input
                onChange={handleChange}
                name="email"
                value={formData.email}
                type="text"
                id="username"
                required
                className="peer font-semibold w-full h-14 rounded-xl bg-transparent border border-[#445664] px-4 pt-5 text-white outline-none focus:border-white/60"
              />

              <label
                htmlFor="username"
                className="absolute left-4 top-1/2 -translate-y-1/2 font-semibold text-[#96a6b4] text-md pointer-events-none transition-all duration-200 peer-focus:top-3 peer-focus:text-[14px] peer-focus:text-[#96a6b4] peer-valid:top-3 peer-valid:text-[14px]"
              >
                Mobile number, username or email
              </label>
            </div>

            <div className="relative w-full mt-3">
              <input
                onChange={handleChange}
                name="password"
                value={formData.password}
                type="password"
                id="password"
                required
                className="peer font-semibold w-full h-14 rounded-xl bg-transparent border border-[#445664] px-4 pt-5 text-white outline-none focus:border-white/60"
              />

              <label
                htmlFor="password"
                className="absolute left-4 top-1/2 -translate-y-1/2 font-semibold text-[#96a6b4] text-md pointer-events-none transition-all duration-200 peer-focus:top-3 peer-focus:text-[14px] peer-focus:text-[#96a6b4] peer-valid:top-3 peer-valid:text-[14px]"
              >
                Password
              </label>
            </div>
            <button
              onClick={() => {
                handleLogin();
              }}
              className={`w-full text-[16px] text-[#ffffff84] bg-[#0d3c71] mt-5 rounded-full font-semibold py-2.5 cursor-not-allowed ${
                isLoginActive && "bg-[#0064e0] text-white cursor-pointer"
              }`}
            >
              Log in
            </button>
            <button className="w-full text-[#f1f4f7eb] hover:bg-[#2d383d] rounded-full py-3 mt-3 font-semibold cursor-pointer">
              Forgot password?
            </button>
            <div className="w-full border border-[#445664] mt-16 rounded-full flex py-2.5 items-center justify-center hover:bg-[#2d383d] gap-2">
                <FacebookIcon/>
              <button className="text-md font-semibold cursor-pointer">Log in with Facebook</button>
            </div>
            <Link to='/signup' className="w-full border border-[#4599ff] hover:bg-[#2d383d] mt-4 rounded-full flex py-2.5 items-center justify-center">
              <button  className="text-md font-semibold text-[#4599ff] cursor-pointer">Create new account</button>
            </Link>
            <div className="self-center w-15 mt-10">
            <MetaIcon/>
            </div>
          </div>
        </div>
      </div>
      <div className="py-5">
        <Footer />
      </div>
    </div>
  );
};

export default Login;
