import React from 'react'
import { NavLink } from 'react-router-dom'
import styles from './Navbar.module.css'
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  return (
<nav className="bg-cyan-900 sticky w-full z-50 top-0 py-5">
  <div className='xl:container mx-auto lg:px-16'> 
  <div className="max-w-7xl flex flex-wrap items-center justify-between p-3">
    <NavLink className={`${styles.brandName}`} to={"/"}>Start framework</NavLink>
    <button onClick={() => setIsOpen(!isOpen)} data-collapse-toggle="navbar-default" type="button" className="text-white inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-body rounded-base md:hidden hover:bg-neutral-secondary-soft hover:text-heading focus:outline-none focus:ring-2 focus:ring-neutral-tertiary" aria-controls="navbar-default" aria-expanded={isOpen}>
       
        <i className="fa-solid fa-bars"></i>    </button>
    <div className={`${isOpen ? "block" : "hidden"} w-full md:block md:w-auto`} id="navbar-default">
      <ul className="font-medium flex flex-col p-4 md:p-0 rounded-base md:flex-row md:mt-0">
        <li>
          <NavLink to="/" onClick={() => setIsOpen(false)} className={({isActive})=> `text-white block py-2 px-3 text-heading rounded-base md:p-3 uppercase  ${isActive ? "bg-teal-500 rounded-2xl":""}`} aria-current="page">Home</NavLink>
        </li>
        <li>
          <NavLink to="/about" onClick={() => setIsOpen(false)} className={({isActive})=> `text-white block py-2 px-3 text-heading rounded md:p-3 uppercase  ${isActive ? "bg-teal-500 rounded-2xl":""}`}>About</NavLink>
        </li>
        <li>
          <NavLink to="/portfolio" onClick={() => setIsOpen(false)} className={({isActive})=> `text-white block py-2 px-3 text-heading rounded md:p-3 uppercase  ${isActive ? "bg-teal-500 rounded-2xl":""}`}>Portfolio</NavLink>
        </li>
        <li>
          <NavLink to="/contact" onClick={() => setIsOpen(false)} className={({isActive})=> `text-white block py-2 px-3 text-heading rounded md:p-3 uppercase  ${isActive ? "bg-teal-500 rounded-2xl":""}`}>Contact</NavLink>
        </li>
      </ul>
    </div>
  </div>
  </div>
</nav>

  )
}
