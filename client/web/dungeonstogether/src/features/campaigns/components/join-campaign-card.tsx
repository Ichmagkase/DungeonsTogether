import FormFactory from "@/components/shared/formfactory";
import { useState } from "react";
import { JOIN_CAMPAIGN_WITH_CODE_CONFIG, CREATE_CAMPAIGN_FORM_CONFIG } from "@/forms/campaigns/campaigns.configs";
import { addPlayer } from "@/services/server/players";
import { useRequiredUser } from "@/context/AuthProvider";
import { createCampaign } from "@/services/server/campaigns";
import { errorHandler } from "@/utils/errors";

export default function CreateOrJoinCampaignCard({ loadCampaigns }: { loadCampaigns: () => Promise<void> }) {
  const [joinCampaignVisible, setJoinCampaignVisible] = useState(false);
  const [createCampaignVisible, setCreateCampaignVisible] = useState(false);
  const [error, setError] = useState('');
  const user = useRequiredUser();

  const onSubmitJoin = async (data: any) => {
    try {
      const token = await user.getIdToken();
      const code = data.code;
      await addPlayer(token, code);
      loadCampaigns();
      setJoinCampaignVisible(false);
    } catch (e) {
      setError("Unable to add user to campaign");
      console.error(e)
    }
  }

  const onSubmitCreate = async (data: any) => {
    try {
      const token = await user.getIdToken();
      const c = {
        campaignName: data.campaignName,
        campaignDescription: data.campaignDescription
      }
      await createCampaign(token, c);
      loadCampaigns();
      setCreateCampaignVisible(false);
    } catch (e) {
      const message = errorHandler(e);
      setError(message);
    }
  }

  return (
    <div className="border border-white bg-(--theme-background2) min-w-[70vw] p-6">
      {!joinCampaignVisible && !createCampaignVisible && (
        <div className="md:flex space-y-3 justify-between items-center">
          <h1>Campaigns</h1>
          <div className="space-x-6 space-y-3 md:space-y-0">
            <button onClick={() => { setCreateCampaignVisible(true) }} className="cursor-pointer bg-(--theme-hl3) p-3">
              Create a new campaign
            </button>
            <button onClick={() => { setJoinCampaignVisible(true) }} className="cursor-pointer p-3 bg-(--theme-hl3)">
              Join Campaign via invite code
            </button>
          </div>
        </div>
      )}
      {joinCampaignVisible && (
        <div className="flex flex-col items-center space-y-6">
          <h1>Join Campaign</h1>
          <FormFactory config={JOIN_CAMPAIGN_WITH_CODE_CONFIG} onSubmit={onSubmitJoin} />
          <div className="text-center">
            <button onClick={() => { setJoinCampaignVisible(false) }} className="cursor-pointer">
              Cancel
            </button>
          </div>
        </div>
      )}
      {createCampaignVisible && (
        <div className="text-white">
          {!error && (
            <div className="flex flex-col items-center">

              <h1>Create a Campaign</h1>
              <FormFactory config={CREATE_CAMPAIGN_FORM_CONFIG} onSubmit={onSubmitCreate} />
              <div className="text-center text-white">
                <button onClick={() => { setCreateCampaignVisible(false) }} className="cursor-pointer">
                  Cancel
                </button>
              </div>
            </div>
          )}
          {error && (
            <span className='text-red-600 font-bold'>{error}</span>
          )}
        </div>
      )}
      {error && (
        <span className='text-red-600 font-bold'>{error}</span>
      )}
    </div>
  )
}
