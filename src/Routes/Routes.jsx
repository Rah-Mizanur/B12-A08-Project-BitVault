import { createBrowserRouter } from "react-router";
import RootLayout from "../Layout/RootLayout";
import Home from "../pages/Home";
import Apps from "../pages/Apps";
import InstalledApps from "../pages/InstalledApps";
import AppDetails from "../pages/AppDetails";
import ErrorPage from "../Component/ErrorPage";
import ErrorApp from "../Component/ErrorApp";


const router = createBrowserRouter([
    {
        path: '/',
        element : <RootLayout/>,
        errorElement : <ErrorPage></ErrorPage>,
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
            },
            {
                path :'/app-details/:id',
                element : <AppDetails></AppDetails>,
                errorElement:<ErrorApp></ErrorApp>
               
            }
        ]
    }
])

export default router