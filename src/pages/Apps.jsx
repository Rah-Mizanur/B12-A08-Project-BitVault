import React, { useState } from 'react'
import useApps from '../hooks/useApps'
import AppCard from '../Component/AppCard'
import { Link } from 'react-router'
import LoadSpinner from '../Component/LoadSpinner'

const Apps = () => {
  const { apps ,loading} = useApps()
  const [search, setSearch] = useState('')
  const term = search.trim().toLowerCase()
  const searchApps = term? (apps.filter(app => app.title.toLowerCase().includes(term))) : apps
  
  return (
    <div >
      <div className='max-w-[95%] mx-auto'>
        <h1 className='text-[6vw] font-bold capitalize text-center'> Our all applications </h1>
        <p className='text-center '>Explore All Apps on the Market developed by us. We code for Millions</p>
      </div>
      <div className='max-w-[95%] mx-auto flex md:justify-between flex-col justify-items-center md:flex-row  my-4 gap-4'>
        <h1 className='text-2xl capitalize font-bold'>({searchApps.length}) Apps found</h1>
        < input type="text" placeholder="🔍search Apps" value={search} onChange={(e)=> setSearch(e.target.value)}
        className="bg-transparent px-4 py-1 w-70 outline text-md text-gray-700 placeholder-gray-400"
        />

      </div>
      {
        loading?
        (<LoadSpinner></LoadSpinner>):( <div>

      {
        searchApps.length === 0 ?
        (
          <div className='text-center max-w-[95%] mx-auto'> 
            <h1 className='text-[6vw] font-bold capitalize mb-4'> No apps found </h1>
            <button  className='btn btn-primary capitalize'>see all apps</button>
          </div>
        ):(
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 my-4 max-w-[95%] mx-auto'>
        {
          searchApps.map(app => <AppCard key={app.id} app={app}></AppCard>)
        }
      </div>
        )
      }
    </div>)
      }
   
      
    </div>
  )
}

export default Apps


