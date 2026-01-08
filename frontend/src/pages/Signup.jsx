import React, { useContext, useState } from 'react'
import Footer from '../components/Footer'
import InstagramLogo from '../assets/img/InstagramLogo'
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import MetaIcon from '../assets/svg/Login Svg/MetaIcon';
import DownArrow from '../assets/svg/Login Svg/DownArrow';
import { dates, months, years } from '../components/BirthDate';
import { useNavigate } from "react-router-dom";
const Signup = () => {
  
    const navigate = useNavigate();
  const monthMap = {
  January: 1,
  February: 2,
  March: 3,
  April: 4,
  May: 5,
  June: 6,
  July: 7,
  August: 8,
  September: 9,
  October: 10,
  November: 11,
  December: 12,
};

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    name: "",
    username: "",
    month: "Month",
    day: "Day",
    year: "Year"
  });
  const [error, setError] = useState({
    email: "",
    formData: ""
  })
  const handleBirthData = ((data, type) => {
    setFormData((prev) => ({
      ...prev,
      [type]: data,
    }));
    setType(null)
    setList(null)

  })
  const { SignUp } = useContext(AuthContext);

  const [list, setList] = useState(null);
  const [type, setType] = useState(null);
  const [openUp, setOpenUp] = useState(false);

  const isSignupActive =
    formData.email.length >= 1 &&
    formData.password.length >= 6 &&
    formData.name.length >= 1 &&
    formData.username.length >= 1 && formData.day != 'Day' && formData.month != 'Month' && formData.year != 'Year'

  const handleBirth = (type, e) => {
    setType(type);

    if (type === "month") setList(months);
    if (type === "year") setList(years);
    if (type === "day") setList(dates);

    const rect = e.currentTarget.getBoundingClientRect();
    const dropdownHeight = 360; // h-90 approx
    const spaceBelow = window.innerHeight - rect.bottom;

    setOpenUp(spaceBelow < dropdownHeight);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

  };
  const addError = (name, error) => {
    setError((prev) => ({
      ...prev,
      [name]: error,
    }))
  }

const handleSignup = async () => {
  addError('email','')
  addError('formData','')
  const day = parseInt(formData.day, 10);
  const month = monthMap[formData.month]; // ✅ name → number
  const year = parseInt(formData.year, 10);
      if (!emailRegex.test(formData.email)) {
      addError('email','Enter Valid Email!')
    }

  const today = new Date();
  const dob = new Date(year, month - 1, day);

  let age = today.getFullYear() - dob.getFullYear();
  const m = today.getMonth() - dob.getMonth();

  if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) {
    age--;
  }
  if(age<10)
  {
    addError('formData','You are Underage')
  }
  
  if(error.email != '' || error.formData != '')
  {
    return ;
  }
  else
  {
     navigate("/signup/otp", {
      state: {
        formData
      }
    });
  }
};

  return (
    <div className='w-full h-fit bg-[#152127] flex items-center justify-center flex-col'>
      <div className='w-150 h-full pt-10 flex flex-col'>
        <Link to='/login' className='w-fit hover:bg-[#2d383d] p-2 rounded-full cursor-pointer'>
          <svg viewBox="0 0 24 24" fill="#96a6b4" width="24px" height="24px">
            <path fillRule="evenodd" clipRule="evenodd" d="M16.753 4.341a1 1 0 0 0-1.412-.094l-8 7a1 1 0 0 0 0 1.506l8 7a1 1 0 0 0 1.318-1.506L9.518 12l7.14-6.247a1 1 0 0 0 .094-1.412z"></path>
          </svg>
        </Link>

        <div className='w-full px-3.5 mt-2'>
          <div className='w-15'>
            <MetaIcon />
          </div>

          <p className='mt-3.5 text-white font-medium text-2xl'>
            Get started on Instagram
          </p>

          <p className='mt-1 text-[#f1f4f7] text-[17px]'>
            Sign up to see photos and videos from your friends.
          </p>

          {/* EMAIL */}
          <p className='mt-3 text-[#f1f4f7] font-semibold text-lg'>
            Mobile number or email
          </p>

          <div className="relative w-full mt-3">
            <input
              onChange={handleChange}
              name="email"
              value={formData.email}
              type="text"
              required
              className={`peer font-semibold w-full h-14 rounded-xl bg-transparent border border-[#445664] px-4 pt-5 text-white outline-none focus:border-white/60 ${error.email != '' && 'border-red-300'}`}
            />
            <label className={`absolute left-4 top-1/2 -translate-y-1/2 font-semibold text-[#96a6b4] transition-all peer-focus:top-3 peer-focus:text-[14px] peer-valid:top-3 peer-valid:text-[14px] ${error.email != '' && 'text-red-300'}`}>
              Mobile number or email
            </label>
          </div>
          {error.email != '' && <p className='w-fit mt-2 text-[14px] text-red-300'>{error.email}</p>}
          {/* PASSWORD */}
          <p className='mt-3 text-[#f1f4f7] font-semibold text-lg'>Password</p>
          <div className="relative w-full mt-3">
            <input
              onChange={handleChange}
              name="password"
              value={formData.password}
              type="password"
              required
              className="peer font-semibold w-full h-14 rounded-xl bg-transparent border border-[#445664] px-4 pt-5 text-white outline-none focus:border-white/60"
            />
            <label className="absolute left-4 top-1/2 -translate-y-1/2 font-semibold text-[#96a6b4] transition-all peer-focus:top-3 peer-focus:text-[14px] peer-valid:top-3 peer-valid:text-[14px]">
              Password
            </label>
          </div>

          {/* BIRTHDAY */}
          <p className='mt-3 text-[#f1f4f7] font-semibold text-lg'>Birthday</p>

          <div className='relative w-full flex mt-3 justify-between gap-4'>
            {list && (
              <div
                className={`absolute ${type === 'day' && 'left-49'} ${type === 'year' && 'left-98'} z-10 ${openUp ? "bottom-full mb-2" : "top-full mt-2"
                  }`}
              >
                <div className="h-90 w-45 rounded-2xl bg-[#25363f] overflow-hidden">
                  <div className="h-full simple-scroll">
                    {list.map((item, index) => (
                      <p onClick={() => handleBirthData(item, type)}
                        key={index}
                        className="px-3 py-2 text-white hover:bg-[#3a525f] cursor-pointer font-semibold"
                      >
                        {item}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            )}

            <div
              onClick={(e) => handleBirth("month", e)}
              className={`w-full flex p-4 border border-[#445664] rounded-2xl items-center justify-between cursor-pointer ${error.formData != '' && 'border-red-300'}`}
            >
              <p className={`text-[#96a6b4] font-semibold ${error.formData != '' && 'text-red-300'}`}>{formData.month}</p>
              <DownArrow />
            </div>

            <div
              onClick={(e) => handleBirth("day", e)}
              className={`w-full flex p-4 border border-[#445664] rounded-2xl items-center justify-between cursor-pointer ${error.formData != '' && 'border-red-300'}`}
            >
              <p className={`text-[#96a6b4] font-semibold ${error.formData != '' && 'text-red-300'}`}>{formData.day}</p>
              <DownArrow />
            </div>

            <div
              onClick={(e) => handleBirth("year", e)}
              className={`w-full flex p-4 border border-[#445664] rounded-2xl items-center justify-between cursor-pointer ${error.formData != '' && 'border-red-300'}`}
            >
              <p className={`text-[#96a6b4] font-semibold ${error.formData != '' && 'text-red-300'}`}>{formData.year}</p>
              <DownArrow />
            </div>
          </div>

          {/* NAME */}
          <p className='mt-3 text-[#f1f4f7] font-semibold text-lg'>Name</p>
          <div className="relative w-full mt-3">
            <input
              onChange={handleChange}
              name="name"
              value={formData.name}
              type="text"
              required
              className="peer font-semibold w-full h-14 rounded-xl bg-transparent border border-[#445664] px-4 pt-5 text-white outline-none focus:border-white/60"
            />
            <label className="absolute left-4 top-1/2 -translate-y-1/2 font-semibold text-[#96a6b4] transition-all peer-focus:top-3 peer-focus:text-[14px] peer-valid:top-3 peer-valid:text-[14px]">
              Full name
            </label>
          </div>

          {/* USERNAME */}
          <p className='mt-3 text-[#f1f4f7] font-semibold text-lg'>Username</p>
          <div className="relative w-full mt-3">
            <input
              onChange={handleChange}
              name="username"
              value={formData.username}
              type="text"
              required
              className="peer font-semibold w-full h-14 rounded-xl bg-transparent border border-[#445664] px-4 pt-5 text-white outline-none focus:border-white/60"
            />
            <label className="absolute left-4 top-1/2 -translate-y-1/2 font-semibold text-[#96a6b4] transition-all peer-focus:top-3 peer-focus:text-[14px] peer-valid:top-3 peer-valid:text-[14px]">
              Username
            </label>
          </div>
          <p className='text-[#f1f4f7] font-medium mt-5'>People who use our service may have uploaded your contact information to Instagram. <span className='text-[#4ba9fe]'>Learn more.</span></p>
          <p className='text-[#f1f4f7] font-medium mt-3'>By tapping Submit, you agree to create an account and to Instagram's  <span className='text-[#4ba9fe]'>Terms</span>, <span className='text-[#4ba9fe]'>Privacy Policy</span> and <span className='text-[#4ba9fe]'> Cookies Policy</span>.</p>
          <p className='text-[#f1f4f7] font-medium mt-3'>The <span className='text-[#4ba9fe]'>Privacy Policy</span> describes the ways we can use the information we collect when you create an account. For example, we use this information to provide, personalize and improve our products, including ads.</p>

          <button
            disabled={!isSignupActive}
            onClick={handleSignup}
            className={`w-full mt-5 rounded-full py-2.5 font-semibold ${isSignupActive
              ? "bg-[#0064e0] text-white cursor-pointer"
              : "bg-[#0d3c71] text-[#ffffff84] cursor-not-allowed"
              }`}
          >
            Submit
          </button>

          <Link
            to='/login'
            className="w-full border border-[#445664] mt-3 rounded-full flex py-2.5 items-center justify-center hover:bg-[#2d383d]"
          >
            <span className="font-semibold text-white">
              I already have an account
            </span>
          </Link>
        </div>
      </div>

      <div className='py-5'>
        <Footer />
      </div>
    </div>
  );
};

export default Signup;
