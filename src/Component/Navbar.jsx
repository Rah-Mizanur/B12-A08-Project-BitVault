import { faGithub } from '@fortawesome/free-brands-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'
import { NavLink, useNavigate } from 'react-router'
import logoImg from '../assets/web-logo.png'
const Navbar = () => {
    const navigate = useNavigate()
    const myGithubUrl = 'https://github.com/Rah-Mizanur'
  return (

      <div className="navbar bg-base-100 shadow-sm">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
           <li> <NavLink to='/'> Home</NavLink></li>
     <li> <NavLink to='/apps'> Apps</NavLink></li>
     <li> <NavLink to='/installed-apps'> installation</NavLink></li>
      </ul>
    </div>
    <div className='flex items-center ' onClick={()=> navigate('/')}>
        <figure  className='w-10 h-8 bg-green-500 '>
        <img src={logoImg} className='cover' alt="logo img here" />
        </figure>
    <a  className=" text-xl font-bold">Bit<span className='text-red-300'>Vault</span></a>
    </div>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1">
     <li> <NavLink to='/' className={({isActive})=> `${isActive? 'border-b-4 border-[#633EE3]':''}`}> Home</NavLink></li>
     <li> <NavLink to='/apps' className={({isActive})=> `${isActive? 'border-b-4 border-[#633EE3]':''}`}> Apps</NavLink></li>
     <li> <NavLink to='/installed-apps' className={({isActive})=> `${isActive? 'border-b-4 border-[#633EE3]':''}`}> installation</NavLink></li>
    </ul>
  </div>
  <div className="navbar-end">
    <a href={myGithubUrl} target='blank' className="btn bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white"><FontAwesomeIcon icon={faGithub}/> Contribute </a>
  </div>
</div>

  )
}

export default Navbar
