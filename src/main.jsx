import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'


import './App.css'

import {
  RouterProvider
} from "react-router";
import { router } from './routes/Routes';
import { HelmetProvider } from 'react-helmet-async';
createRoot(document.getElementById('root')).render(
  <StrictMode>
     <HelmetProvider>

        <RouterProvider router={router} />

     </HelmetProvider>
     
  </StrictMode>,
)
