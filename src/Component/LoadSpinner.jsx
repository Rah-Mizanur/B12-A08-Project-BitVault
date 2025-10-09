import React from 'react'
import loadImg  from '../assets/logo.png'
const LoadSpinner = () => {
  return (
    <div className='flex text-center justify-center items-center mt-40 mb-40'>
       <h1 className='text-[6vw] font-bold'> L </h1>
       <div className='animation-spin'>
       <img className='w-25' src={loadImg} alt="" />
       </div>
       <h1 className='text-[6vw] font-bold leading-20'> OADING </h1>
       
    </div>
  )
}

export default LoadSpinner
