import React from 'react'
import logoImg from '../assets/web-logo.png'
import { NavLink } from 'react-router'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCopyright } from '@fortawesome/free-regular-svg-icons'
const Footer = () => {
  return (
<>
   <footer className="footer sm:footer-horizontal bg-base-200 text-base-content p-10">
  <aside>
      <img className='w-25' src={logoImg} alt="" />
    <p>
         <a  className=" text-xl font-bold">Bit<span className='text-red-300'>Vault</span></a>
      <br />
      Providing reliable tech since 1992
    </p>
  </aside>
  <nav>
   
     <NavLink to='/'> Home</NavLink>
     <NavLink to='/apps'> Apps</NavLink>
     <NavLink to='/installed-apps'> installation</NavLink>

  </nav>
  
  
 
</footer>
<div><h1 className='text-center text-xl  font-medium bg-gray-300 shadow-sm py-4'> <FontAwesomeIcon icon={faCopyright}/> Copyright 2025</h1></div>
</>
  )
}

export default Footer
