import FormFactory from "@/components/shared/formfactory";
import { useState } from "react";
import { JOIN_CAMPAIGN_WITH_CODE_CONFIG } from "@/forms/campaigns/campaigns.configs";
import { addPlayer } from "@/services/server/players";
import { useRequiredUser } from "@/context/AuthProvider";

export default function JoinCampaignCard({ loadCampaigns }: { loadCampaigns: () => Promise<void> }) {
  const [clicked, setClicked] = useState(false);
  const [error, setError] = useState('');
  const user = useRequiredUser();

  const handleClick = () => {
    setClicked(true);
  }

  const onSubmit = async (data: any) => {
    try {
      const token = await user.getIdToken();
      const code = data.code;
      await addPlayer(token, code);
      console.log("successfully added user");
      loadCampaigns()
    } catch (e) {
      setError("Unable to add user to campaign");
      console.error(e)
    }
  }

  return (
    <>
      {clicked && (
        <FormFactory config={JOIN_CAMPAIGN_WITH_CODE_CONFIG} onSubmit={onSubmit} />
      )}
      {!clicked && (
        <button onClick={handleClick} className="border border-white cursor-pointer">
          Join Campaign via invite code
        </button>
      )}
      {error && (
        <span className='text-red-600 font-bold'>{error}</span>
      )}
    </>
  )
}
