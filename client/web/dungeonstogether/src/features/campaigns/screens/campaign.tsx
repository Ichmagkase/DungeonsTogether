import { useRequiredUser } from "@/context/AuthProvider";
import InviteCode from "../components/invite-code";
import ConfigureCampaignModal from "../components/configure-campaign-modal";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { leaveCampaign } from "@/services/server/campaigns";
import CharacterWidget from "@/features/characters/components/character-widget";

export default function CampaignPage() {
  const user = useRequiredUser();
  const params = useParams();
  const [error, setError] = useState('');
  const [campaignID, setCampaignID] = useState('');
  const [configuring, setConfiguring] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const thisCampaignID = params.id
    console.log("campaign id: ", thisCampaignID)
    if (!thisCampaignID) {
      setError("Error getting CampaignID, or a campaign with this ID does not exist")
      return;
    }
    setCampaignID(thisCampaignID)
  }, [])

  const handleLeaveCampaign = async () => {
    const token = await user.getIdToken()
    const thisCampaignID = params.id
    if (!thisCampaignID) {
      setError("Error getting CampaignID, or a campaign with this ID does not exist")
      return;
    }
    await leaveCampaign(token, campaignID)
    navigate("/dashboard")
  }

  const handleConfigureCampaign = () => {
    setConfiguring(true)
  }

  return (
    <div className="bg-(--theme-background1) w-full min-h-screen text-white">
      <div className="pt-6 space-y-10 mx-6" >
        <div className="text-center">
          <h1>Campaign Name here</h1>
        </div>
        <div className="flex space-x-10 justify-between">
          <p>Campaign description goes here</p>
          <div className="flex space-x-6">
            <button className="bg-(--theme-hl1) p-3 cursor-pointer">
              Start Session
            </button>
            <InviteCode campaignID={campaignID} />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-20 min-h-[70vh]">
          <div className="bg-(--theme-contrast) p-6">
            <h1>Your character</h1>
            <CharacterWidget campaignID={campaignID} />
          </div>
          <div className="bg-(--theme-contrast) p-6">
            <h1>The Party</h1>
          </div>
          <div className="bg-(--theme-contrast) p-6">
            <h1>Tools and Info</h1>
            <button onClick={handleLeaveCampaign} className="p-3 bg-(--theme-contrast) cursor-pointer">
              Leave campaign
            </button>
            <button onClick={handleConfigureCampaign} className="border border-white cursor-pointer">
              Configure Campaign
            </button>
            {configuring && (
              <ConfigureCampaignModal campaignID={campaignID} />
            )}
          </div>

        </div>
      </div>
      {error && (
        <span className='text-red-600 font-bold'>{error}</span>
      )}
    </div>
  )
}
