import React from 'react'
import errorImage from'../assets/App-Error.png'
import { useNavigate } from 'react-router'
const ErrorApp = () => {
    const navigate = useNavigate()
  return (
    <>
    <div className='items-center flex flex-col max-w-[95%] mx-auto mt-4'>
      <img src={errorImage} alt="" />
      <h1 className='text-[6vw] font-bold capitalize '> Oops!! App not found !</h1>
      <p className='text-2xl font-medium text-center'>The App you are requesting is not found in our system , please try another apps</p>
      <button onClick={()=> navigate(-1)} className='btn btn-primary mt-4'>Go Back</button>
    </div>
  
    </>
  )
}

export default ErrorApp
