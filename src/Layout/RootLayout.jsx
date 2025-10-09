import React from 'react'
import Navbar from '../Component/Navbar'
import { Outlet, useNavigation } from 'react-router'
import Footer from '../Component/Footer'
import LoadSpinner from '../Component/LoadSpinner'
import ErrorPage from '../Component/ErrorPage'
import ErrorApp from '../Component/ErrorApp'
import Charts from '../Component/Charts'

const RootLayout = () => {
  const navigation = useNavigation()
  console.log(navigation.state)
    return (
       <div className='flex flex-col min-h-screen'>
  <Navbar></Navbar>
  <div className='flex-1 my-4'>
    {
      navigation?.state === 'loading'?(<LoadSpinner></LoadSpinner>):(<Outlet></Outlet>)
    }
  </div>
  {/* <Charts></Charts> */}
  <Footer></Footer>
  </div>
    )
}

export default RootLayout
