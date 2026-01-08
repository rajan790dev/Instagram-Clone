import React, { useEffect } from 'react'
import { Link, useLocation } from "react-router-dom";
import Center from '../components/Center'
import Suggestion from '../components/Suggestion'
import SearchBar from '../components/SearchBar';
import SideBar from '../components/Sidebar';

const Home = () => {
  
  const { pathname } = useLocation();
  useEffect(()=>{

  },[pathname])
  return (
    <div className="w-full h-full text-white flex">
  <SideBar />

  <div className=' ml-20 w-full min-[1264px]:ml-62 h-fit'>
    {pathname === '/search' && <SearchBar />}
    <Center />
  </div>
</div>

  )
}

export default Home