import React from 'react';
import { NavLink } from 'react-router';
import Logo from "../../../src/assets/logo.png"

const Header = () => {
    return (
        <header className="flex justify-between items-center p-4 bg-base-100 text-black shadow-2xl">
      <div>
        <NavLink to="/" className="font-bold text-xl"><div className='flex items-center gap-1'>
            <img className='w-6 h-6' src={Logo} alt="" />AppZone</div></NavLink>
      </div>
      <nav className="flex gap-4">
        <NavLink to={"/"} className={({isActive})=>isActive?"underline":"none"}>Home</NavLink>
        <NavLink to={"/App"} className={({isActive})=>isActive?"underline":"none"}>App</NavLink>
        <NavLink to={"/Installation"} className={({isActive})=>isActive?"underline":"none"}>Installation</NavLink>
        
      </nav>
      <div>
        <button className='btn btn-primary'>
            <a href="https://github.com/yourprofile" target="_blank">Contribution</a>
        </button>
      </div>
    </header>
    );
};

export default Header;