import { useLocation } from 'react-router'

import React from 'react'
import Charts from '../Component/Charts'
import DetailsCard from '../Component/DetailsCard'
//  chars ands description not create Properly 
const AppDetails = () => {
  const location = useLocation()

  const {description, ratings } = location.state
 
  return (
    <>
    <DetailsCard detail ={location.state}></DetailsCard>
    <div>
      <h1> ratings </h1>
      <div>
        <Charts ratings={ratings}></Charts>
      </div>
    </div>
    <div className='max-w-[95%] mx-auto'>
      <p className='rows-3 gap-6 '> 
        <span className='font-bold text-xl'> description :</span> {description}
      </p>
    </div>
    </>

  )
}

export default AppDetails
