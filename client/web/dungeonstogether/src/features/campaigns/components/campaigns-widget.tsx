import { getCampaignCards, type CampaignCardProps } from "@/services/server/campaigns"
import { useEffect, useState } from "react"
import CampaignCard from "./campaign-card";
import { useRequiredUser } from "@/context/AuthProvider";
import CreateCampaignCard from "./create-campaign-card";
import JoinCampaignCard from "./join-campaign-card";

export default function CampaignCardsWidget() {
  const [campaignList, setCampaignList] = useState<CampaignCardProps[]>([]);
  const [error, setError] = useState('');
  const user = useRequiredUser();

  const loadCampaigns = async () => {
    try {
      const token = await user.getIdToken();
      const campaignPropsList = getCampaignCards(token)
      setCampaignList(await campaignPropsList);
    } catch (e) {
      setError("Error fetching user's campaigns")
    }
  }

  useEffect(() => {
    const e = async () => {
      await loadCampaigns();
    }
    e();
  }, []);

  return (
    <div className="text-white space-y-5">
      {!error && campaignList.map((campaign) => (
        <div key={campaign.campaignID}>
          <CampaignCard {...campaign} />
        </div>
      ))
      }
      {!error && (
        <div className="flex">
          {/* Refactor this into CreateOrJoinCampaignCard */}
          <CreateCampaignCard />
          <JoinCampaignCard loadCampaigns={loadCampaigns} />
        </div>
      )}
      {error && (
        <span className='text-red-600 font-bold'>{error}</span>
      )}
    </div >
  )
}
