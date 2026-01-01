import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter,RouterProvider } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
const router = createBrowserRouter([
  {
    path : '/',
    element : <p>Home Page</p>,
    errorElement : <p>404 Not Found 😊</p>,
  },{
    path : '/videos',
    element : <p>Videos Page</p>,
  }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}>
      <App />
    </RouterProvider>
  </StrictMode>,
)
