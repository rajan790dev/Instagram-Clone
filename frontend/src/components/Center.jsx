import React from 'react'
import Story from './Story'
import Suggestion from './Suggestion'
import Post from './Post'

const Center = () => {
  
 const post = [
  {
    username: "rajan",
    profile:"https://res.cloudinary.com/dnuba4mov/image/upload/v1759062421/d8cp6sf832vrh19kko0s.jpg",
    img: "https://res.cloudinary.com/dnuba4mov/image/upload/v1759062421/d8cp6sf832vrh19kko0s.jpg",
    time: "1h",
    likes: 100,
    title: "Hero",
    comments: 500,
    liked:false
  },
  {
    username: "rajan",    
    profile:"https://res.cloudinary.com/dnuba4mov/image/upload/v1759062421/d8cp6sf832vrh19kko0s.jpg",
    img: "https://res.cloudinary.com/dnuba4mov/image/upload/v1759062421/d8cp6sf832vrh19kko0s.jpg",
    time: "1h",
    likes: 100,
    title: "Hero",
    comments: 500,
    liked:true
  }
];

  return (
    <div className='w-full h-screen flex justify-center'>
      <div className='w-152 h-fit  flex flex-col items-center '>
        <div className='fixed left-50'>
        </div>
      <Story/>
      <div className='w-120 flex flex-col '>
        {post.map((item)=>{
          return(
            <Post item={item}/>
          )
        })}
      </div>
      </div>
      <Suggestion/>
    </div>
  )
}

export default Center