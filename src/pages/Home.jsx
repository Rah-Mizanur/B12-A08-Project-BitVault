import React from 'react'
import Banner from '../Component/Banner'
// import useApps from '../hooks/useApps'
import State from '../Component/State'
import AppCard from '../Component/AppCard'
import { Link } from 'react-router'
import useApps from '../hooks/useApps'
import LoadSpinner from '../Component/LoadSpinner'
const Home = () => {
  const {apps,loading} = useApps()
  
// const apps = useLoaderData()
const trendApps = apps.slice(0,8)

  return (
    <div>
        <Banner> </Banner>
        <State></State>
     <div>
        <h1 className='text-4xl font-bold capitalize text-center mt-6'> trending Apps </h1>
        <p className='text-center max-w-[95%] mx-auto'>Explore All Trending Apps on the Market developed by us</p>
     </div>
     {
      loading? (<LoadSpinner></LoadSpinner>):(
     <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 my-4 max-w-[95%] mx-auto'>
        {
          trendApps.map(app => <AppCard key={app.id} app={app}></AppCard>)
        }
     </div>
      )
     }
     <div className='flex items-center justify-center my-4'>
     <Link to='/apps' className='btn btn-primary '> See All Apps</Link>
     </div>
    </div>
  )
}

export default Home
