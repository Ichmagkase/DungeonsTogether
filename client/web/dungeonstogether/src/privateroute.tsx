import { Outlet, Navigate } from "react-router-dom"
import { useAuth } from "./contexts/authContext/AuthProvider"

export default function PrivateRoute() {
  const auth = useAuth();

  if (auth.userLoggedIn) {
    return (
      <Outlet />
    )
  } else {
    return (
      <Navigate to="/auth/login" />
    )
  }
}
