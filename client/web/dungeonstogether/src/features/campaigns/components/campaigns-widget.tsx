import { getCampaignCards, type CampaignCardProps } from "@/services/server/campaigns"
import { useEffect, useState } from "react"
import CampaignCard from "./campaign-card";
import { useRequiredUser } from "@/context/AuthProvider";
import CreateCampaignCard from "./create-campaign-card";

export default function CampaignCardsWidget() {
  const [campaignList, setCampaignList] = useState<CampaignCardProps[]>([]);
  const [error, setError] = useState('');
  const user = useRequiredUser();

  useEffect(() => {
    const e = async () => {
      try {
        const token = await user.getIdToken();
        const campaignPropsList = getCampaignCards(token)
        setCampaignList(await campaignPropsList);
      } catch (e) {
        console.error('EVERYBODAH DANCE NYOW')
        console.error("campaign-widget.tsx: ", e);
        setError("Error fetching user's campaigns")
      }
    }
    e();
  }, []);

  return (
    <div className="border border-white text-white">
      {!error && campaignList.map((campaign) => (
        <div key={campaign.campaignID}>
          < CampaignCard {...campaign} />
        </div>
      ))
      }
      {!error && (
        <CreateCampaignCard />
      )}
      {
        error && (
          <span className='text-red-600 font-bold'>{error}</span>
        )
      }
    </div >
  )
}
