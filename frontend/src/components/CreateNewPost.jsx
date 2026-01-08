import React, { useState } from 'react'
import CenterPostIcon from '../assets/svg/CenterPostIcon'
import ImageCropper from './ImageCropper';
import CustomImageCropper from './CustomImageCropper';
import { useNavigate } from "react-router-dom";
const CreateNewPost = ({setCreatePostOpen}) => {
  const [preview, setPreview] = useState(null);
  const [finalImage, setFinalImage] = useState(null);
  const [text, setText] = useState("");
  const {navigate} = useNavigate();
  const handleImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };
  return preview || finalImage ? (
    <>
      {finalImage ? (
        <div className='fixed w-full h-full rounded-t-3xl z-100 flex flex-col items-center justify-center'>
          <div className='w-[54%] min-w-150 bg-black rounded-t-2xl text-center py-2 font-semibold flex justify-between px-4'>
            <button onClick={() => { setFinalImage(null) }} className="text-sm text-gray-300 cursor-pointer">
              Back
            </button>
            Create new post
            <button onClick={() => {setCreatePostOpen(false)}} className="text-sm text-[#5088ff] cursor-pointer">
              Share
            </button>
          </div>
          <div className='flex w-[54%]'>
            <div className='w-[40%] min-w-165 h-170 bg-[#212328] flex flex-col items-center justify-center gap-2 rounded-bl-2xl'>
              <img className='w-full h-full rounded-bl-2xl' src={finalImage} alt="" />
            </div>
            <div className='w-full h-full bg-[#212328] rounded-br-2xl px-4 py-4'>
              <div className='flex items-center gap-2.5'>
                <img className='w-8 h-8 rounded-full' src="https://res.cloudinary.com/dnuba4mov/image/upload/v1759062421/d8cp6sf832vrh19kko0s.jpg" alt="" />
                <p className='text-[13px] font-semibold'>rajan_pj_</p>
              </div>
              <textarea value={text} onChange={(e) => setText(e.target.value)} className='w-full h-30 mt-4 outline-none' ></textarea>
              <div className='mt-5 flex justify-between items-center'>
                <svg aria-label="Emoji" class="x1lliihq x1n2onr6 x1roi4f4" fill="gray" height="20" role="img" viewBox="0 0 24 24" width="20"><title>Emoji</title><path d="M15.83 10.997a1.167 1.167 0 1 0 1.167 1.167 1.167 1.167 0 0 0-1.167-1.167Zm-6.5 1.167a1.167 1.167 0 1 0-1.166 1.167 1.167 1.167 0 0 0 1.166-1.167Zm5.163 3.24a3.406 3.406 0 0 1-4.982.007 1 1 0 1 0-1.557 1.256 5.397 5.397 0 0 0 8.09 0 1 1 0 0 0-1.55-1.263ZM12 .503a11.5 11.5 0 1 0 11.5 11.5A11.513 11.513 0 0 0 12 .503Zm0 21a9.5 9.5 0 1 1 9.5-9.5 9.51 9.51 0 0 1-9.5 9.5Z"></path></svg>
                <p className='text-gray-500 font-semibold text-xs'>{text.length}/2000</p>
                </div>
                <div className='flex mt-5  items-center justify-between gap-2.5'>
                  <input type="text" placeholder='Add location' className='outline-none w-full'/>
                  <svg aria-label="Add location" class="x1lliihq x1n2onr6 x1roi4f4" fill="currentColor" height="16" role="img" viewBox="0 0 24 24" width="16"><title>Add location</title><path d="M12.053 8.105a1.604 1.604 0 1 0 1.604 1.604 1.604 1.604 0 0 0-1.604-1.604Zm0-7.105a8.684 8.684 0 0 0-8.708 8.66c0 5.699 6.14 11.495 8.108 13.123a.939.939 0 0 0 1.2 0c1.969-1.628 8.109-7.424 8.109-13.123A8.684 8.684 0 0 0 12.053 1Zm0 19.662C9.29 18.198 5.345 13.645 5.345 9.66a6.709 6.709 0 0 1 13.417 0c0 3.985-3.944 8.538-6.709 11.002Z"></path></svg>
                </div>
                <div className='flex mt-5  items-center justify-between gap-2.5'>
                  <input type="text" placeholder='Add collaborators' className='outline-none w-full'/>
                  <svg aria-label="Add collaborators" class="x1lliihq x1n2onr6 x1roi4f4" fill="currentColor" height="16" role="img" viewBox="0 0 24 24" width="16"><title>Add collaborators</title><path d="M21 10a1 1 0 0 0-1 1v9c0 .932-.643 1.71-1.507 1.931C18.429 19.203 16.199 17 13.455 17H8.55c-2.745 0-4.974 2.204-5.037 4.933A1.999 1.999 0 0 1 2 20V6c0-1.103.897-2 2-2h9a1 1 0 1 0 0-2H4C1.794 2 0 3.794 0 6v14c0 2.206 1.794 4 4 4h14c2.206 0 4-1.794 4-4v-9a1 1 0 0 0-1-1zM8.549 19h4.906a3.05 3.05 0 0 1 3.045 3H5.505a3.05 3.05 0 0 1 3.044-3z"></path><path d="M6.51 11.002c0 2.481 2.02 4.5 4.502 4.5 2.48 0 4.499-2.019 4.499-4.5s-2.019-4.5-4.5-4.5a4.506 4.506 0 0 0-4.5 4.5zm7 0c0 1.378-1.12 2.5-2.498 2.5-1.38 0-2.501-1.122-2.501-2.5s1.122-2.5 2.5-2.5a2.502 2.502 0 0 1 2.5 2.5zM23.001 3.002h-2.004V1a1 1 0 1 0-2 0v2.002H17a1 1 0 1 0 0 2h1.998v2.003a1 1 0 1 0 2 0V5.002h2.004a1 1 0 1 0 0-2z"></path></svg>
                </div>
            </div>
          </div>
        </div>
      )
        : <CustomImageCropper
          image={preview}
          onBack={() => setPreview(null)}
          onNext={(img) => {
            setFinalImage(img);
          }}
        />}

    </>
  )
    : (<>
      <div className='fixed w-full h-full rounded-t-3xl z-100 flex flex-col items-center justify-center'>
        <div className='w-[35%] min-w-150 bg-black rounded-t-2xl text-center py-2 font-semibold'>
          Create new post
        </div>
        <div className='w-[35%] min-w-150 h-170 bg-[#212328] flex flex-col items-center justify-center gap-2'>
          <CenterPostIcon />
          <p className='text-[20px]'>Add photos and videos to create a new post.</p>
          <input
            type="file"
            accept="image/*"
            className="hidden"
            id="imageUpload"
            onChange={handleImage}
          />

          <label
            htmlFor="imageUpload"
            className="inline-block py-1.5 px-4 rounded-lg bg-enabledBlue mt-2 font-semibold text-[14px] cursor-pointer hover:bg-disabledBlue"
          >
            Select from device
          </label>

        </div>
      </div>
    </>)
}

export default CreateNewPost
