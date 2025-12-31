import { Outlet } from "react-router-dom";
import HeaderBar from "./components/layout/headerbar";

export default function Application() {
  return (
    <div className="h-screen flex flex-col">
      <HeaderBar />
      <div className="flex-1 overflow-hidden">
        <Outlet />
      </div>
    </div>
  )
}
