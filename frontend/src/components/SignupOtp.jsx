import React, { useContext, useState } from 'react'
import { Link, useLocation } from 'react-router-dom';
import Footer from './Footer';
import { AuthContext } from '../context/AuthContext';

const SignupOtp = () => {
    const { state } = useLocation();
    const [otp, setOtp] = useState(null);
    const {SignUp} = useContext(AuthContext);
    const handleSignup = async () => {
        if(otp!='123456')
        {
            return ;
        }
        await SignUp(state.formData);
    }
    return (
        <div className='w-full h-screen bg-[#152127] flex items-center flex-col'>
            <div className='w-150 h-fit pt-10 flex flex-col'>
                <Link to='/login' className='w-fit hover:bg-[#2d383d] p-2 rounded-full cursor-pointer'>
                    <svg viewBox="0 0 24 24" fill="#96a6b4" width="24px" height="24px">
                        <path fillRule="evenodd" clipRule="evenodd" d="M16.753 4.341a1 1 0 0 0-1.412-.094l-8 7a1 1 0 0 0 0 1.506l8 7a1 1 0 0 0 1.318-1.506L9.518 12l7.14-6.247a1 1 0 0 0 .094-1.412z"></path>
                    </svg>
                </Link>
                <div className='px-4 text-white'>
                    <p className='text-[28px] font-semibold'>Enter the confirmation code</p>
                    <p className='font-medium text-[#ffffffdf]'>To confirm your account, enter the 6-digit code we sent to {state.formData.email}</p>
                    <div className="relative w-full mt-3">
                        <input
                            onChange={(e) => setOtp(e.target.value)}
                            value={otp}
                            type="text"
                            id="otp"
                            required
                            className="peer font-semibold w-full h-14 rounded-xl bg-transparent border border-[#445664] px-4 pt-5 text-white outline-none focus:border-white/60"
                        />

                        <label
                            htmlFor="otp"
                            className="absolute left-4 top-1/2 -translate-y-1/2 font-semibold text-[#96a6b4] text-md pointer-events-none transition-all duration-200 peer-focus:top-3 peer-focus:text-[14px] peer-focus:text-[#96a6b4] peer-valid:top-3 peer-valid:text-[14px]"
                        >
                            Confirmation code
                        </label>
                    </div>
                    <button onClick={handleSignup} className={`w-full mt-5 rounded-full py-2.5 font-semibold bg-[#0064e0] text-white cursor-pointer`}>
                        Continue</button>

                    <button
                        className="w-full border border-[#445664] mt-3 rounded-full flex py-2.5 items-center justify-center hover:bg-[#2d383d]"
                    >
                        <span className="font-semibold text-white">
                            I didn't get the code
                        </span>
                    </button>

                    <p className='text-[#4ba9fe] font-semibold w-full text-center mt-10'>I already have an account</p>
                </div>
            </div>
            <div className='mt-15'><Footer/></div>
        </div>
    )
}

export default SignupOtp