import { createBrowserRouter } from "react-router";
import RootLayout from "../Layout/RootLayout";
import Home from "../pages/Home";
import Apps from "../pages/Apps";
import InstalledApps from "../pages/InstalledApps";


const router = createBrowserRouter([
    {
        path: '/',
        element : <RootLayout/>,
        children :[
            {
                index : true,
                element : <Home></Home>,
            //    loader : ()=> fetch('../appsData.json')
            },
            {
                path : '/apps',
                element : <Apps></Apps>
            },
            {
                path:'/installed-apps',
                element :<InstalledApps></InstalledApps>
            }
        ]
    }
])

export default router