import { getCampaigns, type CampaignCardProps } from "@/services/server/campaigns"
import { useEffect, useState } from "react"
import CampaignCard from "./campaign-card";
import { useRequiredUser } from "@/context/AuthProvider";
import CreateOrJoinCampaignCard from "./join-campaign-card";

export default function CampaignCardsWidget() {
  const [campaignList, setCampaignList] = useState<CampaignCardProps[]>([]);
  const [error, setError] = useState('');
  const user = useRequiredUser();

  const loadCampaigns = async () => {
    try {
      const token = await user.getIdToken();
      const campaignPropsList = getCampaigns(token)
      setCampaignList(await campaignPropsList as CampaignCardProps[]);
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
    <div className="text-white space-y-5 w-full">
      {!error && (
        <div className="flex">
          <CreateOrJoinCampaignCard loadCampaigns={loadCampaigns} />
        </div>
      )}
      {!error && campaignList.length == 0 && (
        <div className="text-center">
          <h1>You are not in any campaigns! Join or create one to get started</h1>
        </div>
      )}
      <div className="overflow-y-scroll max-h-[80vh] space-y-5 
        flex
        md:block
        space-x-5
  [&::-webkit-scrollbar]:w-2
  [&::-webkit-scrollbar-thumb]:bg-gray-600
  [&::-webkit-scrollbar-thumb]:rounded-lg
        ">
        {!error && campaignList.map((campaign) => (
          <div key={campaign.campaignID}>
            <CampaignCard {...campaign} />
          </div>
        ))
        }
      </div>
      {error && (
        <span className='text-red-600 font-bold'>{error}</span>
      )}
    </div >
  )
}
