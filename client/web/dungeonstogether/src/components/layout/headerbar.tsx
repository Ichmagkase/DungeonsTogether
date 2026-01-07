import { Link } from "react-router-dom";
import { useAuth } from "@/context/AuthProvider";

export default function HeaderBar() {
  const auth = useAuth();
  const user = auth.currentUser;
  return (
    <div className="w-full h-20 bg-(--theme-background2) text-white flex justify-between justify-items-center items-center p-5">
      <Link to="/home">Dungeons together</Link>

      {/* if not logged in   */}
      {!user && (
        <div className="justify-end">
          <Link to="/auth/login" className="underline mr-10 p-0 ">
            Login
          </Link>
          <Link to="/auth/signup" className="underline mr-10 p-0">
            Sign Up
          </Link>
        </div>
      )}
      {user && (
        <div className="justify-end">
          <Link to="/dashboard" className="underline mr-10 p-0">
            Dashboard
          </Link>
        </div>
      )}
    </div>
  )
}
