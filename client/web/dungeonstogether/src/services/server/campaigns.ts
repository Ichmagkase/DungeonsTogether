import z from "zod";

const CampaignCardSchema = z.object({
  "campaign-id": z.string(),
  "campaign-name": z.string(),
  "campaign-description": z.string(),
  "last-session": z.string(),
  "campaign-status": z.string(),
  "campaign-owner-id": z.string()
}).transform((data) => ({
  campaignID: data["campaign-id"],
  campaignName: data["campaign-name"],
  campaignDescription: data["campaign-description"],
  lastSession: data["last-session"],
  campaignStatus: data["campaign-status"],
  campaignOwnerId: data["campaign-owner-id"],
}));

export type CampaignCardProps = z.infer<typeof CampaignCardSchema>;

/**
 * Fetch campaign cards for a specific user
 */
export async function getCampaignCards(token: string): Promise<CampaignCardProps[]> {
  const apiPrefix = import.meta.env.VITE_API_PREFIX;
  const url = apiPrefix + "/api/get-campaigns";
  return await fetch(url, {
    method: 'GET',
    headers: {
      'Content-type': 'application/json',
      'Authorization': `Bearer ${token}`
    }
  }).then(async (response) => {
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    const bodyData = await response.json();
    console.log("Response data: ", bodyData);
    return z.array(CampaignCardSchema).parse(bodyData);
  })
}

/**
* Create campaign card
*/
export async function createCampaign(token: string, campaign: CampaignCardProps): Promise<void> {
  const apiPrefix = import.meta.env.VITE_API_PREFIX;
  const url = apiPrefix + "/api/create-campaign";
  return await fetch(url, {
    method: 'POST',
    body: JSON.stringify({
      "campaign-name": campaign.campaignName,
      "campaign-description": campaign.campaignDescription,
    }),
    headers: {
      'Content-type': 'application/json',
      'Authorization': `Bearer ${token}`
    }
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      console.log("/api/create/campaign request sent successfully")
    });
}
