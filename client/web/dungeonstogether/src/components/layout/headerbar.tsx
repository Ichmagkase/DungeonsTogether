import { Link } from "react-router-dom";
import { Menu } from "lucide-react"

export default function HeaderBar() {
  return (
    <div className="w-full h-20 bg-(--theme-background2) text-white flex justify-between justify-items-center items-center p-5">
      {/* if not logged in   */}
      <Menu size={30} className="justify-" />
      <div className="justify-end">
        <Link to="/auth/login" className="underline mr-10 p-0 ">
          Login
        </Link>
        <Link to="/auth/signup" className="underline mr-10 p-0">
          Sign Up
        </Link>
      </div>
    </div>
  )
}
