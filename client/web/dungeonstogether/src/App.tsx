import './App.css'
import { RouterProvider } from 'react-router-dom'
import { router } from "./router"
import { AuthProvider } from './contexts/authContext/AuthProvider'

/**
 * Returns the main application
 *
 * Application wrapped by AuthProvider context to make authentication state 
 * available to all components 
 */
function App() {
  return (
    <>
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>
    </>
  )
}

export default App
