import Login from "./auth/screens/login"
import SignUp from "./auth/screens/signup"
import Dashboard from "./dashboard"
import HomePage from "./homepage"
import PrivateRoute from "./privateroute"
import ForgotPassword from "./auth/screens/forgotpassword"
import { createBrowserRouter, Navigate } from "react-router-dom";

/**
 * router defines all routes in the application.
 *
 * All children of PrivateRoute are secured behind auth
 */
export const router = createBrowserRouter([
  { path: "/", element: <Navigate to="/home" replace /> },
  { path: "/home", element: <HomePage /> },
  { path: "/auth/login", element: <Login /> },
  { path: "/auth/signup", element: <SignUp /> },
  { path: "/auth/forgot-password", element: <ForgotPassword /> },
  {
    element: <PrivateRoute />,
    children: [
      { path: "/dashboard", element: <Dashboard /> }
    ]
  }
]);
