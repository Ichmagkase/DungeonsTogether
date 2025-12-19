import Dashboard from "@/pages/dashboard"
import HomePage from "@/pages/homepage"
import PrivateRoute from "@/routes/privateroute"
import Login from "@/features/auth/screens/login"
import SignUp from "@/features/auth/screens/signup"
import ForgotPassword from "@/features/auth/screens/forgotpassword"
import AuthActionHandler from "@/features/auth/auth-action-hander"
//import VerifyEmail from "@/features/auth/screens/verifyemail"
import ResetPassword from "@/features/auth/screens/resetpassword"
import FinishSignup from "@/features/auth/screens/finish-signup"
import AuthLayout from "@/features/auth/layouts/auth-layout"
import { createBrowserRouter, Navigate } from "react-router-dom";

/**
 * router defines all routes in the application.
 *
 * All children of PrivateRoute are secured behind auth
 */
export const router = createBrowserRouter([
  { path: "/", element: <Navigate to="/home" replace /> },
  { path: "/home", element: <HomePage /> },
  {
    element: <AuthLayout />,
    children: [
      { path: "/auth/login", element: <Login /> },
      { path: "/auth/signup", element: <SignUp /> },
      { path: "/auth/forgot-password", element: <ForgotPassword /> },
      { path: "/auth/auth-action-hander", element: <AuthActionHandler /> },
      { path: "/auth/reset-password", element: <ResetPassword /> },
      //     { path: "/auth/verify-email", element: <VerifyEmail /> },
      { path: "/auth/finish-signup", element: <FinishSignup /> },
    ]
  },
  {
    element: <PrivateRoute />,
    children: [
      { path: "/dashboard", element: <Dashboard /> },
    ]
  }
]);
