import React, { useContext, useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";

import InstaHomeLogo from "../assets/svg/InstaHomeLogo";
import HomeIcon from "../assets/svg/HomeIcon";
import SearchIcon from "../assets/svg/SearchIcon";
import ExploreIcon from "../assets/svg/ExploreIcon";
import ReelIcon from "../assets/svg/ReelIcon";
import MessageIcon from "../assets/svg/MessageIcon";
import NotificationIcon from "../assets/svg/NOtificationIcon";
import NewPostIcon from "../assets/svg/NewPostIcon";
import MoreIcon from "../assets/svg/MoreIcon";
import MetaIcon from "../assets/svg/MetaIcon";
import PostIcon from "../assets/svg/PostIcon";
import AIIcon from "../assets/svg/AIIcon";

import { AuthContext } from "../context/AuthContext";
import CreateNewPost from "./CreateNewPost";

const SideBar = () => {
  const { pathname } = useLocation();
  const { logout } = useContext(AuthContext);

  const [active, setActive] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);
  const [createPostOpen, setCreatePostOpen] = useState(false);

  const boxRef = useRef(null);

  /* ----------------- Responsive logic ----------------- */
  useEffect(() => {
    const handleResize = () => {
      if (
        pathname === "/search" ||
        pathname === "/notifications" ||
        window.innerWidth < 1264
      ) {
        setActive(true);
      } else {
        setActive(false);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [pathname]);

  /* ----------------- Outside click close ----------------- */
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (boxRef.current && !boxRef.current.contains(e.target)) {
        setCreateOpen(false);
      }
    };

    if (createOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [createOpen]);

  /* ----------------- Nav Item ----------------- */
  const NavItem = ({ to, label, Icon, onClick }) => {
    const isActive = pathname === to;

    return (
      <Link
        to={to}
        onClick={onClick}
        className={`${
          pathname === "/search" || pathname === "/notifications"
            ? "w-fit"
            : "w-full"
        } h-12.5 rounded-md flex items-center px-3 gap-4 hover:bg-[#ffffff18] ${
          isActive ? "font-bold" : ""
        }`}
      >
        {to === "/profile" ? (
          <img
            className={`w-7 h-7 rounded-full ${
              isActive ? "bg-white p-0.5" : ""
            }`}
            src="https://res.cloudinary.com/dnuba4mov/image/upload/v1759062421/d8cp6sf832vrh19kko0s.jpg"
            alt="profile"
          />
        ) : (
          <Icon active={isActive} />
        )}

        {(pathname === "/search" || pathname === "/notifications") ? null : (
          <p className="hidden pt-0.5 min-[1264px]:block">{label}</p>
        )}
      </Link>
    );
  };

  return (
    <>
      {/* ---------------- Sidebar ---------------- */}
      <div className="min-[1264px]:w-61.25 fixed h-screen flex flex-col px-3 py-10 border-r border-[#ffffff22] bg-[#0c1014] z-40">
        <div className="pl-3">
          <InstaHomeLogo active={active} />
        </div>

        {/* Nav Items */}
        <div className="flex flex-col gap-1.5 mt-8">
          <NavItem to="/" label="Home" Icon={HomeIcon} />
          <NavItem to="/search" label="Search" Icon={SearchIcon} />
          <NavItem to="/explore" label="Explore" Icon={ExploreIcon} />
          <NavItem to="/reels" label="Reels" Icon={ReelIcon} />
          <NavItem to="/messages" label="Messages" Icon={MessageIcon} />
          <NavItem to="/notifications" label="Notifications" Icon={NotificationIcon} />

          <NavItem
            to="#"
            label="Create"
            Icon={NewPostIcon}
            onClick={(e) => {
              e.preventDefault();
              setCreateOpen((prev) => !prev);
            }}
          />

          <NavItem to="/profile" label="Profile" Icon={SearchIcon} />
        </div>

        {/* Bottom */}
        <div className="flex flex-col mt-auto -mb-5 gap-2">
          <NavItem to="/more" label="More" Icon={MoreIcon} onClick={logout} />
          <NavItem to="/meta" label="Also from Meta" Icon={MetaIcon} />
        </div>
      </div>

      {/* ---------------- Create Menu ---------------- */}
      {createOpen && (
        <div
          ref={boxRef}
          className="fixed top-123 left-3 bg-[#222529] rounded-lg shadow-lg z-50 overflow-hidden"
        >
          <button
            onClick={() => {
              setCreateOpen(false);
              setCreatePostOpen(true);
            }}
            className="w-50 flex items-center px-4 py-3 hover:bg-[#ffffff18]"
          >
            <span>Post</span>
            <span className="ml-auto">
              <PostIcon />
            </span>
          </button>

          <button className="w-50 flex items-center px-4 py-3 hover:bg-[#ffffff18]">
            <span>AI</span>
            <span className="ml-auto">
              <AIIcon />
            </span>
          </button>
        </div>
      )}

      {/* ---------------- Create Post Modal ---------------- */}
      {createPostOpen && <CreateNewPost setCreatePostOpen={setCreatePostOpen}/>}
    </>
  );
};

export default SideBar;
