import { apiPrefix } from "./config";

export async function getStatSpreadSchemaFromCampaign(token: string, campaignID: string) {
  const url = apiPrefix + `/api/v1/campaigns/${campaignID}/stats`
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
  const url = apiPrefix + `/api/v1/campaigns/${campaignID}/stats`
  return await fetch(url, {
    method: 'PUT',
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


