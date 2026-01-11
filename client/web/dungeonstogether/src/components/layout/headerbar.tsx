import { Link } from "react-router-dom";
import { doSignOut } from "@/services/firebase/firebase-auth-api";
import { useAuth } from "@/context/AuthProvider";

export default function HeaderBar() {
  const auth = useAuth()
  const user = auth.currentUser

  const logout = async () => {
    await doSignOut()
  }

  return (
    <div className="w-full h-[10vh] md:h-[8vh] bg-(--theme-background2) text-white flex justify-between justify-items-center items-center p-5">
      <Link to="/home">Dungeons together</Link>

      {/* if not logged in   */}
      {!user && (
        <div className="justify-end">
          <Link to="/auth/login" className="underline mr-5 md:mr-10 p-0 ">
            Login
          </Link>
          <Link to="/auth/signup" className="underline md:mr-10 p-0">
            Sign Up
          </Link>
        </div>
      )}
      {user && (
        <div className="justify-end">
          <Link to="/dashboard" className="underline mr-5 md:mr-10 p-0">
            Dashboard
          </Link>
          <button onClick={logout} className="underline md:mr-10 p-0 cursor-pointer">
            Logout
          </button>
        </div>
      )}
    </div>
  )
}
