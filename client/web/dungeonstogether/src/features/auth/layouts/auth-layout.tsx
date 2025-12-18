import { Outlet } from "react-router-dom"

export default function AuthLayout() {
  // put a shared style between auth components here
  return (
    <div className="min-h-screen w-full bg-(--theme-background1) relative overflow-hidden">
      <div className="absolute inset-0 z-0 bg-[url('/bg1.jpg')] bg-cover bg-center opacity-100 brightness-[1] flex items-center justify-center">
        <div className="bg-white opacity-80 max-w-md flex items-center justify-center rounded-3xl border-2 border-(--theme-hl4)">
          <Outlet />
        </div>
      </div>
    </div>
  )
}
