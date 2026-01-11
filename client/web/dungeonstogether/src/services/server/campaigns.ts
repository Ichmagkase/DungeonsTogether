import z from "zod";
import { apiPrefix } from "./config";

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
  campaignOwnerID: data["campaign-owner-id"],
}));

export type CampaignCardProps = z.infer<typeof CampaignCardSchema>;

// Get Campaign Cards
export async function getCampaigns(token: string, campaignID?: string): Promise<CampaignCardProps[]> {
  const queryParams = campaignID ? `?campaignID=${campaignID}` : "";
  const url = apiPrefix + "/api/v1/campaigns" + queryParams;
  return await fetch(url, {
    method: 'GET',
    headers: {
      'Content-type': 'application/json',
      'Authorization': `Bearer ${token}`
    }
  })
    .then(async (response) => {
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      const bodyData = await response.json();
      const normalizedData = Array.isArray(bodyData) ? bodyData : [bodyData]

      return z.array(CampaignCardSchema).parse(normalizedData);
    })
}

/**
* Create campaign card
*/
export async function createCampaign(token: string, partialCampaign: { campaignName: string, campaignDescription: string }): Promise<void> {
  const url = apiPrefix + "/api/v1/campaigns";
  return await fetch(url, {
    method: 'POST',
    body: JSON.stringify({
      "campaign-name": partialCampaign.campaignName,
      "campaign-description": partialCampaign.campaignDescription,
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
      console.log("/api/create-campaign request sent successfully")
    });
}

