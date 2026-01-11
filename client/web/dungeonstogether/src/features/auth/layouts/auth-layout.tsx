import { Outlet } from "react-router-dom"

export default function AuthLayout() {
  // put a shared style between auth components here
  return (
    <div className="min-h-screen bg-(--theme-contrast)">
      <div className="min-h-[90vh] w-full bg-(--theme-contrast) relative overflow-hidden">
        <div className="absolute inset-0 z-0 bg-cover bg-center opacity-100 brightness-[1] flex items-center justify-center">
          <div className="p-10 bg-(--theme-background1) border-(--theme-hl3) opacity-80 max-w-md flex rounded-3xl border-2">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  )
}
