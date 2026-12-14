import './App.css'
import Home from './Home/Home'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './Layout/Layout'
import About from './About/About'
import Contact from './Contact/Contact'
import Portfolio from './Portfolio/Portfolio'

function App() {
 const router = createBrowserRouter([
    {
      path:"",
      element:<Layout/>,
      children:[
        {
          index: true ,
          element:<Home/>
        },
        {
          path: "about" ,
          element:<About/>
        },
        {
          path:"portfolio",
          element:<Portfolio/>
        },
        {
          path: "contact" ,
          element:<Contact/>
        }

      ]
    }
  
  ])
  return (
    <>
      <RouterProvider router={router}/>
    </>
  )
}

export default App
