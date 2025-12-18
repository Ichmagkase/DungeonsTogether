import { Outlet, Navigate } from "react-router-dom"
import { useAuth } from "@/context/AuthProvider"

export default function PrivateRoute() {
  const auth = useAuth();

  if (auth.userLoggedIn && auth.currentUser && auth.currentUser.emailVerified) {
    return (
      <Outlet />
    );
  } else {
    return <Navigate to="/auth/login" />;
  }
}
