import React, { useEffect, useState } from 'react'
import downloadImg from '../assets/icon-downloads.png'
import ratingImg from '../assets/icon-ratings.png'
import reviewImg from '../assets/icon-review.png'
import { addToAppsDB, getStoredData } from '../utility/AddToDB'
import { toast, ToastContainer } from 'react-toastify'


const DetailsCard = ({detail}) => {
  useEffect(()=>{
    const getData = getStoredData()
    const isStored = getData.some(data => data === detail.id)
    setDisabled(isStored)
    if(isStored){
      setInstallBtn('Installed')
    }
  },[])
 
  const { title, companyName, image, downloads, ratingAvg, size, reviews,id } = detail

   const downLoadsInMillions = Number(downloads) / 1000000
  
const handleInstall=id=>{
  if(isDisabled){
    return 
  }
  addToAppsDB(id)
  setInstallBtn('Installed')
  setDisabled(true)
  toast("App Installing ...")

}
 const [installBtn ,setInstallBtn] = useState(`Install Now (${size}) MB`)
 const [isDisabled , setDisabled] = useState(false)
 
  return (
    <>
      <div className="max-w-[95%] mx-auto p-6 bg-white shadow-md rounded-md gap-20 flex flex-col sm:flex-row items-center sm:justify-between space-x-6 ">

      <div className="flex-shrink-0 ">
        <div className="w-24 h-24 bg-blue-100 rounded-2xl flex items-center justify-center">
          <img className='h-full w-full object-cover' src={image} alt="" />
        </div>
      </div>
      <div className="flex-1">
        <h2 className="text-xl font-semibold text-gray-800"> {title}</h2>
        <p className="text-sm text-gray-500">Developed by <span className="text-blue-500 hover:underline">{companyName}</span></p>


        <div className="flex items-center mt-4 md:gap-20 space-x-6">
          <div className="flex flex-col justify-items-center space-x-2">
            <img className='w-6' src={downloadImg} alt="" />
            <p className="text-xs text-gray-500">Downloads</p>
            <p className="text-xl font-bold text-gray-800">{downLoadsInMillions}M</p>
          </div>
          <div className="flex flex-col justify-items-center space-x-2">
            <img className='w-6' src={ratingImg} alt="" />
            <p className="text-xs text-gray-500">Average ratings</p>
            <p className="text-xl font-bold text-gray-800">{ratingAvg}</p>
          </div>
          <div className="flex flex-col justify-items-center space-x-2">
            <img className='w-6' src={reviewImg} alt="" />
            <p className="text-xs text-gray-500">Total Reviews</p>
            <p className="text-xl font-bold text-gray-800">{reviews}</p>
          </div>
        </div>
        <div className="mt-4">
          <button className="bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600 transition" disabled={isDisabled} onClick={()=>{handleInstall(id)}}  >
            {installBtn}
          </button>
        </div>
      </div>
    </div>
    <ToastContainer/>
    </>
  )
}

export default DetailsCard
