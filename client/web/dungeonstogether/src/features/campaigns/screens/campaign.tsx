import { useRequiredUser } from "@/context/AuthProvider";
import InviteCode from "../components/invite-code";
import ConfigureCampaignModal from "../components/configure-campaign-modal";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { removePlayer } from "@/services/server/players";
import CharacterWidget from "@/features/characters/components/character-widget";
import { getCampaigns, type CampaignCardProps } from "@/services/server/campaigns";
import PlayerListWidget from "../components/player-list-widget";

export default function CampaignPage() {
  const user = useRequiredUser();
  const params = useParams();
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('');
  const [configuring, setConfiguring] = useState(false);
  const [token, setToken] = useState('');
  const [campaign, setCampaign] = useState<CampaignCardProps>({
    campaignID: "",
    campaignDescription: "",
    campaignName: "",
    campaignOwnerID: "",
    campaignStatus: "",
    lastSession: "",
  })
  const navigate = useNavigate();

  useEffect(() => {
    const e = async () => {
      const thisToken = await user.getIdToken();
      setToken(thisToken);
      const campaignID = params.id
      if (!campaignID) {
        setError("Error getting CampaignID, or a campaign with this ID does not exist")
        return;
      }
      // Get campaign
      const thisCampaign = await getCampaigns(thisToken, campaignID);
      setCampaign(thisCampaign[0]);
      setLoading(false);
    }
    e();
  }, [])

  const handleLeaveCampaign = async () => {
    const thisCampaignID = params.id
    if (!thisCampaignID) {
      setError("Error getting CampaignID, or a campaign with this ID does not exist")
      return;
    }
    await removePlayer(token, campaign.campaignID)
    navigate("/dashboard")
  }

  const handleConfigureCampaign = () => {
    setConfiguring(true)
  }

  return (
    <div className="bg-(--theme-background1) w-full min-h-screen text-white">
      {!loading && (
        <div className="pt-6 space-y-10 mx-6" >
          <div className="text-center">
            <h1>{campaign.campaignName}</h1>
          </div>
          <div className="flex space-x-10 justify-between">
            <p>{campaign.campaignDescription}</p>
            <div className="flex space-x-6">
              <button className="bg-(--theme-hl1) p-3 cursor-pointer">
                Start Session
              </button>
              <InviteCode campaignID={campaign.campaignID} />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-20 min-h-[70vh]">
            <div className="bg-(--theme-contrast) p-6">
              <h1>Your character</h1>
              <CharacterWidget campaignID={campaign.campaignID} />
            </div>
            <div className="bg-(--theme-contrast) p-6">
              <h1>Players</h1>
              <PlayerListWidget />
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
                <ConfigureCampaignModal campaignID={campaign.campaignID} />
              )}
            </div>

          </div>
        </div>
      )}
      {loading && (
        <p>Loading, please wait :)</p>
      )}
      {error && (
        <span className='text-red-600 font-bold'>{error}</span>
      )}
    </div>
  )
}
