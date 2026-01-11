import z from "zod";
import { apiPrefix } from "./config";

const CampaignCodeSchema = z.object({
  "invite-code": z.string(),
  "expires-at": z.string()
}).transform((data) => ({
  inviteCode: data["invite-code"],
  expirationDate: data["expires-at"]
}));

export type CampaignCodeProps = z.infer<typeof CampaignCodeSchema>;

export async function createAndGetInvite(token: string, campaignID: string): Promise<CampaignCodeProps> {
  const url = apiPrefix + `/api/v1/campaigns/${campaignID}/invites`;
  return await fetch(url, {
    method: 'POST',
    body: JSON.stringify({
      "campaign-id": campaignID,
    }),
    headers: {
      'Content-type': 'application/json',
      'Authorization': `Bearer ${token}`,
    }
  })
    .then(async (response) => {
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      const bodyData = await response.json();
      console.log("Response data: ");
      return CampaignCodeSchema.parse(bodyData)
    })
}

