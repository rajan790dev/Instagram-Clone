import React, { useState } from 'react'
import PostThreeDotIcon from './PostThreeDotIcon'
import PostLike from './PostLike'
import PostComment from './PostComment'
import PostShare from './PostShare'
import PostSave from './PostSave'

const Post = ({item}) => {
  const [liked,setLiked] = useState(false)
  return (
    <div className='flex flex-col mt-6 ml-2'>
      <div className='flex items-center p-2'>
        <div className='w-10.75 h-10.75 rounded-full 
            bg-linear-to-tr
            from-[#feda75]
            via-[#d62976]
            to-[#4f5bd5]
            flex items-center justify-center '>
              <img className='w-9.75 h-9.75 rounded-full select-none pointer-events-none bg-black p-0.5' src={item.profile} alt="" />
            </div>
          
          <p className='ml-2 font-semibold text-[14px]'>{item.username}</p>
          <span className='ml-2 text-[#989898]'>•</span>
          <p className='ml-1 text-[#989898] text-[14px]'>{item.time}</p>
          <div className='ml-auto'>
            <PostThreeDotIcon/>
          </div>
      </div>
        <div draggable='false'>
          <img onDoubleClick={()=>{setLiked(!liked)}} draggable='false' className='h-143.25 rounded-xl select-none' src={item.img} alt="" />
        </div>
      <div className='flex mt-3 px-3 gap-3'>
        <div onClick={()=>{setLiked(!liked)}}>
          <PostLike activated={liked}/>
        </div>
        <PostComment/>
        <PostShare/>
        <div className='ml-auto'>
          <PostSave activated={false}/>
        </div>
      </div>
    </div>
  )
}

export default Post
