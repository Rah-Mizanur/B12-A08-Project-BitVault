import React, { useEffect, useState } from 'react'
import useApps from '../hooks/useApps'
import { getStoredData } from '../utility/AddToDB'
import InstalledAppCard from '../Component/InstalledAppCard'
import { toast, ToastContainer } from 'react-toastify'

const InstalledApps = () => {
  const [installApps, setInstallApps] = useState([])
  const { apps } = useApps()
  console.log(installApps)
  const [sort ,setSort] = useState("")
  const [displayApps , setDisplayApps] = useState([])
  console.log(displayApps)
  useEffect(() => {
    const getData = getStoredData()
    const convertData = getData.map(id => parseInt(id))
    const myInstallApps = apps.filter(app => convertData.includes(app.id))

    setInstallApps(myInstallApps)
    setDisplayApps(myInstallApps)

  }, [apps])
  const handleSort = (type) =>{
    setSort(type)
    if(type === "high"){
      const sortByHigh = [...installApps].sort((a,b)=>b.downloads - a.downloads)
      setDisplayApps(sortByHigh)
    }
    else if(type === "low"){
         const sortByLow = [...installApps].sort((a,b)=>a.downloads - b.downloads)
      setDisplayApps(sortByLow)
    }
    else{
      setDisplayApps(installApps)
    }
  }
  const handleUninstall = (id) => {
  const updatedList = installApps.filter(app => app.id !== id);
  setInstallApps(updatedList);
  setDisplayApps(updatedList);
  localStorage.setItem('Applist', JSON.stringify(updatedList.map(app => app.id)));
    toast("App Uninstalling")
};

  return (
    <div className='max-w-[95%] mx-auto'>
      <h1 className='text-center text-[6vw] md:text-[4vw] capitalize font-bold'>your installed apps </h1>
      <p className='text-center '>Explore All Trending Apps on the Market developed by us</p>
      <div className='flex justify-between flex-col sm:flex-row items-center my-4 '>
        <p className='text-xl font-bold capitalize'>{installApps.length} apps found</p>
        <details className="dropdown">
          <summary className="btn m-1">Sort by: Downloads</summary>
          <ul className="menu dropdown-content bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
            <li><a onClick={()=> handleSort('high')}>High-Low</a></li>
            <li><a onClick={()=>handleSort("low")}>Low-High</a></li>
          </ul>
        </details>
      </div>
      <div className='flex flex-col gap-4'>
        {
          displayApps.map(app => <InstalledAppCard key={app.id} app={app} onUninstall = {handleUninstall} ></InstalledAppCard>)
        }
      </div>
      <ToastContainer/>
    </div>
  )
}

export default InstalledApps
