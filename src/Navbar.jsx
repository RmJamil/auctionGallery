import React from 'react';
import './Tab.css';
import { FaRegBell } from "react-icons/fa6";

const Navbar = () => {

    return (
        <div className="navbar bg-base-100 shadow-sm flex justify-between pl-12 pr-12">
  <div className="flex">
    <a className="btn btn-ghost text-xl"><span className='na'>Auction</span> <span className='ng'>Gallery</span> </a>
  </div>
  <div className='flex gap-36 font-bold'>
    <div><a href="#">Home</a></div>
    <div><a href="#">Auction</a></div>
    <div><a href="#">Categories</a></div>
    <div><a href="#">How to work</a></div>
  </div>
  <div className="flex-none">
 
    <div className="dropdown dropdown-end">
      <div tabIndex={0} role="button" className="btn btn-ghost btn-circle bg-white mr-10">
        <div className="indicator">
       
          
          <FaRegBell className='bell ' />
        </div>
      </div>
      
    </div>
    <div className="dropdown dropdown-end">
      <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
        <div className="w-28 rounded-full">
          <img
            alt="Tailwind CSS Navbar component"
            src="https://i.postimg.cc/KzZ2rN9t/pic1.jpg" />
        </div>
      </div>
      <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
        <li>
          <a className="justify-between">
            Profile
            <span className="badge">New</span>
          </a>
        </li>
        <li><a>Settings</a></li>
        <li><a>Logout</a></li>
      </ul>
    </div>
  </div>
</div>
    );
};

export default Navbar;