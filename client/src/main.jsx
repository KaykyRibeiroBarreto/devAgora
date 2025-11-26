import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider, createBrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import Login from './routes/Login.jsx'
import Register from './routes/Register.jsx'
import Write from './routes/write.jsx'
import Home from './routes/home.jsx'
import Single from './routes/single.jsx'
import './assets/styles/main.scss'

const router = createBrowserRouter([
  {
    element: <App />,   
    children: [
      {
        path: "/",
        element: <Home />
      },
      {
        path: "/login",
        element: <Login />
      },
      {
        path: "/register",
        element: <Register />
      },
      {
        path: "/write",
        element: <Write />
      },
      {
        path: "/post/:id",
        element: <Single />
      }
    ]
  }
]);


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
)
