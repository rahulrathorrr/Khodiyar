import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import AppLayout from './Layout/AppLayout'
import ErrorPage from './Components/ErrorPage'
import Home from './Pages/Home'
import CustomCursor from "./Components/CustomCursor";
import Products from './Pages/Products'
import HowWeWork from './Pages/HowWeWork'
import Team from './Pages/Team'
import Contact from './Pages/Contact'
import ThinkersLog from './Pages/ThinkersLog'
import Services from './Pages/Services'
import PrivacyPolicy from './Pages/PrivacyPolicy'
import TermsAndConditions from './Pages/TermsAndConditions'
import CookiePolicy from './Pages/CookiePolicy'
import Disclaimer from './Pages/Disclaimer'

const App = () => {
  const router = createBrowserRouter([
    {
      path: '/',
      element: <AppLayout/>,
      errorElement: <ErrorPage/>,
      children: [
        {
          path: '/',
          element: <Home/>
        },
        {
          path: '/products',
          element: <Products/>
        },
        {
          path: '/services',
          element: <Services/>
        },
        {
          path: '/how-we-work',
          element: <HowWeWork/>
        },
        {
          path: '/thinkers-log',
          element: <ThinkersLog/>
        },
        {
          path: '/team',
          element: <Team/>
        },
        {
          path: '/contact',
          element: <Contact/>
        },
        {
          path: '/privacy-policy',
          element: <PrivacyPolicy/>
        },
        {
          path: '/terms-and-conditions',
          element: <TermsAndConditions/>
        },
        {
          path: '/cookie-policy',
          element: <CookiePolicy/>
        },
        {
          path: '/disclaimer',
          element: <Disclaimer/>
        },
      ]
    }
  ])

  return (
    // 'cursor-none' add kiya hai taaki default mouse pointer hide ho jaye
    <div className="cursor-none min-h-screen">
      <CustomCursor /> {/* <-- Cursor component ko yahan global level pe daal diya */}
      <RouterProvider router={router}></RouterProvider>
    </div>
  )
}

export default App