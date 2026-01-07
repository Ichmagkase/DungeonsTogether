import FormFactory from "@/components/shared/formfactory";
import { useRequiredUser } from "@/context/AuthProvider";
import { CREATE_CAMPAIGN_FORM_CONFIG } from "@/forms/campaigns/campaigns.configs";
import { createCampaign } from "@/services/server/campaigns";
import { errorHandler } from "@/utils/errors";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function CreateCampaign() {
  const [error, setError] = useState('');
  const user = useRequiredUser();
  const navigate = useNavigate();

  const onSubmit = async (data: any) => {
    try {
      const token = await user.getIdToken();
      const c = {
        campaignName: data.campaignName,
        campaignDescription: data.campaignDescription
      }
      createCampaign(token, c)
      navigate("/dashboard")
    } catch (e) {
      const message = errorHandler(e);
      setError(message);
    }
  }
  return (
    <div className="text-white bg-(--theme-background1) w-full min-h-screen">
      {!error && (
        <div>
          <h1>Create a Campaign</h1>
          <FormFactory config={CREATE_CAMPAIGN_FORM_CONFIG} onSubmit={onSubmit} />
        </div>
      )}
      {error && (
        <span className='text-red-600 font-bold'>{error}</span>
      )}
    </div>
  )
}
