import CampaignCardsWidget from "@/features/campaigns/components/campaigns-widget";

/**
 * Private user-specific dashboard
 */
export default function Dashboard() {
  return (
    <div className="bg-(--theme-background1) w-screen h-screen md:flex md:flex-row p-5 space-x-6">
      <CampaignCardsWidget />
      <div className="bg-(--theme-background2) w-full text-white p-6 space-y-6 border border-white">
        <div className="text-center">
          <h1>Welcome to Dungeons Together</h1>
        </div>
        <p>This project in W.I.P., and more features will be coming soon!</p>
      </div>
    </div>
  )
}
