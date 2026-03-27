


import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter } from "react-router"
import {  RouterProvider } from 'react-router/dom';
import './index.css';

import Root from './component/Root/Root.jsx';
import Home from './component/Home/Home.jsx';
import App from './App.jsx';
import Installation from './component/Installation/Installation.jsx';
import Details from './component/Details/Details.jsx';
import Error from './component/Error/Error.jsx'

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />, 
    children: [
      { index: true, element: <Home /> },          
      { path: "App", element: <App /> },         
      { path: "App/:id",
        loader:({params})=>{
return fetch(`../public/data.json${params.id}`)
        },
        element: <Details /> 


      },  
      { path: "Installation", element: <Installation /> },
      { path: "*", element: <Error /> }           
    ]
  }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
     <RouterProvider router={router} />
  </StrictMode>
);