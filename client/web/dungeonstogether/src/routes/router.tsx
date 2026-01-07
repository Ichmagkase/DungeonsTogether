import Dashboard from "@/pages/dashboard"
import HomePage from "@/pages/homepage"
import PrivateRoute from "@/routes/privateroute"
import Login from "@/features/auth/screens/login"
import SignUp from "@/features/auth/screens/signup"
import ForgotPassword from "@/features/auth/screens/forgotpassword"
import AuthActionHandler from "@/features/auth/auth-action-hander"
import ResetPassword from "@/features/auth/screens/resetpassword"
import FinishSignup from "@/features/auth/screens/finish-signup"
import AuthLayout from "@/features/auth/layouts/auth-layout"
import Application from "@/Application"
import CreateCampaign from "@/features/campaigns/screens/create-campaign"
import CampaignPage from "@/features/campaigns/screens/campaign"
import { createBrowserRouter, Navigate } from "react-router-dom";

/**
 * router defines all routes in the application.
 *
 * All children of PrivateRoute are secured behind auth
 */
export const router = createBrowserRouter([
  {
    element: <Application />,
    children: [
      { path: "/", element: <Navigate to="/home" replace /> },
      { path: "/home", element: <HomePage /> },
      { path: "/auth/auth-action-handler", element: <AuthActionHandler /> },
      {
        element: <AuthLayout />,
        children: [
          { path: "/auth/login", element: <Login /> },
          { path: "/auth/signup", element: <SignUp /> },
          { path: "/auth/forgot-password", element: <ForgotPassword /> },
          { path: "/auth/reset-password", element: <ResetPassword /> },
          { path: "/auth/finish-signup", element: <FinishSignup /> },
        ]
      },
      {
        element: <PrivateRoute />,
        children: [
          { path: "/dashboard", element: <Dashboard /> },
          { path: "/create-campaign", element: <CreateCampaign /> },
          { path: "/campaign/:id", element: <CampaignPage /> },
        ]
      }

    ]
  }
]);
