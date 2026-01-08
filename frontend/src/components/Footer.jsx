import React from 'react'
import LanguageSelect from './LanguageSelect'

const Footer = () => {
  return (
    <div className="hidden sm:flex flex-col justify-center items-center text-[#a8a8a8] text-[13px] px-4 gap-5">
                <div className='flex  justify-center flex-wrap gap-3'>
                    <p>Meta</p>
                    <p>About</p>
                    <p>Blog</p>
                    <p>Jobs</p>
                    <p>Help</p>
                    <p>API</p>
                    <p>Privacy</p>
                    <p>Terms</p>
                    <p>Locations</p>
                    <p>Instagram Lite</p>
                    <p>Meta AI</p>
                    <p>Threads</p>
                    <p>Contact Uploading & Non-Users</p>
                    <p>Meta Verified</p>
                </div>
                <div className='flex gap-2 -ml-15'>
                    <LanguageSelect />
                    <p>© 2025 Instagram from Meta</p>
                </div>
            </div>
  )
}

export default Footer