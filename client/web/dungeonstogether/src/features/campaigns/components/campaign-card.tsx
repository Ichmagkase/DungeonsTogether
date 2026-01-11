import { type CampaignCardProps } from "@/services/server/campaigns";
import { Link } from "react-router-dom";

export default function CampaignCard(campaignCardProps: CampaignCardProps) {
  const campaignid = campaignCardProps.campaignID
  return (
    <div className="border p-6 flex space-x-5 bg-(--theme-background2) border-white w-full">
      <div className="flex-1 min-w-0">
        <h1>
          {campaignCardProps.campaignName}
        </h1>
        <p className="wrap-break-word">
          {campaignCardProps.campaignDescription}
        </p>
        <div className="flex space-x-7 min-h-[10vh] items-center">
          <Link to={`/campaign/${campaignid}`} className="bg-(--theme-hl3) cursor-pointer p-3">
            Go to campaign
          </Link>
          <p>
            Last session: {campaignCardProps.lastSession ? campaignCardProps.lastSession : "No sessions yet"}
          </p>
          <p>
            Status: {campaignCardProps.campaignStatus}
          </p>
        </div>
      </div>
    </div >
  )
}
