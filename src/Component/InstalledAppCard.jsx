import { faStar } from '@fortawesome/free-regular-svg-icons'
import { faDownload } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useState } from 'react'
import { getStoredData } from '../utility/AddToDB'

const InstalledAppCard = ({app,onUninstall}) => {
  const getData = getStoredData()
  console.log(getData)
  const {image ,title , downloads, ratingAvg ,size,id} = app
  const downLoadsInMillions = downloads / 1000000
  
  const [getAppsData ,setAppsData] = useState([])
   
    console.log(getAppsData)
  return (
    <div className='flex justify-between shadow-sm rounded-sm px-2 items-center'>
        <div className='flex gap-6'>
      
        <div className='w-20 h-20 rounded-sm p-2'>
        <img  className="w-full h-full object-cover" src={image} alt={title} />
        </div>
      <div className='flex flex-col space-y-4'>
        <h1 className='text-xl font-medium'> {title}</h1>
        <div className='flex gap-2 md:gap-6 '>
            <p className='text-green-500'><FontAwesomeIcon icon={faDownload}/> {downLoadsInMillions}M</p>
            <p className='text-yellow-400'><FontAwesomeIcon icon={faStar}/> {ratingAvg}</p>
            <p className='text-gray-400'>{size} MB</p>
        </div>
      </div>
        </div>
      <div>
        <button onClick={()=>onUninstall(id)} className='btn btn-accent'> uninstall</button>
      </div>
    </div>
  )
}

export default InstalledAppCard
