import React from 'react'
import bannerImg from '../assets/hero.png'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faAppStoreIos, faGooglePlay } from '@fortawesome/free-brands-svg-icons'
const Banner = () => {
    const googlePlay = 'https://play.google.com/store/'
    const appleStore = 'https://www.apple.com/app-store/'

  return (
    <div className='max-w-[95%] mx-auto my-4'>
      <h1 className='text-[6vw] font-bold capitalize text-center lg:leading-20'> we build <br /><span className='text-red-300'>productive</span> apps</h1>
      <p className='text-[]3vw] font-medium text-center my-2 opacity-70'>At BitVault we craft innovative apps designed to make everyday life simpler, smarter, and more exciting. <br />Our goal is to turn your ideas into digital experiences that truly make an impact.</p>

      <div className='flex items-center justify-center my-4'>
        <a href={googlePlay} target='blank' className='btn mr-2'> <FontAwesomeIcon icon={faGooglePlay}/> Play store</a>
        <a href={appleStore} target='blank' className='btn'> <FontAwesomeIcon icon={faAppStoreIos}/> app store</a>
      </div>
      <div className='justify-items-center my-2'>
      <img className='' src={bannerImg} alt=" hero banner showing phone apps" />
      </div>
    </div>
  )
}

export default Banner
