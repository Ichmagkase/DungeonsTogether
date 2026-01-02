import { type CampaignCardProps } from "@/services/server/campaigns";

export default function CampaignCard(campaignCardProps: CampaignCardProps) {
  return (
    <div>
      <h1>
        {campaignCardProps.campaignName}
      </h1>
      <p>
        {campaignCardProps.campaignDescription}
      </p>
      <button className="border border-white cursor-pointer">
        Go to campaign
      </button>
      <p>
        Last session: {campaignCardProps.lastSession}
      </p>
      <p>
        Status: {campaignCardProps.campaignStatus}
      </p>
    </div>
  )
}
