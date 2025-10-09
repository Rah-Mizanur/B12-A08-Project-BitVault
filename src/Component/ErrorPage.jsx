import React from 'react'
import errorImage from'../assets/error-404.png'
import { useNavigate } from 'react-router'
import Navbar from './Navbar'
import Footer from './Footer'
const ErrorPage = () => {
    const navigate = useNavigate()
  return (
    <>
    <Navbar></Navbar>
    <div className='items-center flex flex-col max-w-[95%] mx-auto '>
      <img src={errorImage} alt="" />
      <h1 className='text-[6vw] font-bold'> Oops , Page not found !</h1>
      <p className='text-2xl font-medium text-center'>The page you are looking is not available</p>
      <button onClick={()=> navigate(-1)} className='btn btn-primary mt-4'>Go Back</button>
    </div>
    <Footer></Footer>
    </>
  )
}

export default ErrorPage
