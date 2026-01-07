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
  campaignOwnerID: data["campaign-owner-id"],
}));

export type CampaignCardProps = z.infer<typeof CampaignCardSchema>;
const apiPrefix = import.meta.env.VITE_API_PREFIX;

const CampaignCodeSchema = z.object({
  "invite-code": z.string(),
  "expires-at": z.string()
}).transform((data) => ({
  inviteCode: data["invite-code"],
  expirationDate: data["expires-at"]
}));

export type CampaignCodeProps = z.infer<typeof CampaignCodeSchema>;

/**
 * Fetch campaign cards for a specific user
 */
export async function getCampaignCards(token: string): Promise<CampaignCardProps[]> {

  const url = apiPrefix + "/api/get-campaigns";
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
      return z.array(CampaignCardSchema).parse(bodyData);
    })
}

export async function createCampaignInviteCode(token: string, campaignID: string): Promise<CampaignCodeProps> {
  const url = apiPrefix + "/api/create-campaign-invite-code";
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

export async function joinCampaignWithCode(token: string, code: string): Promise<void> {
  const url = apiPrefix + "/api/join-campaign-with-code";
  return await fetch(url, {
    method: 'POST',
    body: JSON.stringify({
      "code": code,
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
      console.log("/api/join-campaign-with-code request sent successfully")
    });
}

export async function leaveCampaign(token: string, campaignID: string): Promise<void> {
  const url = apiPrefix + "/api/leave-campaign";
  return await fetch(url, {
    method: 'POST',
    body: JSON.stringify({
      "campaign-id": campaignID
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
    })
}

/**
* Create campaign card
*/
export async function createCampaign(token: string, partialCampaign: { campaignName: string, campaignDescription: string }): Promise<void> {
  const url = apiPrefix + "/api/create-campaign";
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

export async function getStatSpreadSchemaFromCampaign(token: string, campaignID: string) {
  const url = apiPrefix + `/api/campaigns/${campaignID}/schema`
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
      const bodyData = await response.json()
      return bodyData;
    })
}

export async function updateStatSpreadSchemaForCampaign(token: string, campaignID: string, statSpreadSchema: { statName: string, statValue: number }[]) {
  const url = apiPrefix + `/api/campaigns/${campaignID}/schema`
  return await fetch(url, {
    method: 'POST',
    headers: {
      'Content-type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify({
      "campaign-id": campaignID,
      "stat-spread-schema": statSpreadSchema
    })
  })
    .then(async (response) => {
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      console.log("/api/create-campaign request sent successfully")
    })
}


