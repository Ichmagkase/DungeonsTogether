import { apiPrefix } from "./config";
import z from "zod";

const PlayerSchema = z.object({
  "display-name": z.string(),
  "user-id": z.string(),
}).transform((data) => ({
  playerName: data["display-name"],
  playerID: data["user-id"]
}));

export type Player = z.infer<typeof PlayerSchema>;

export async function getPlayers(token: string, campaignID: string): Promise<Player[]> {
  const url = apiPrefix + `/api/v1/campaigns/${campaignID}/players`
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
      return z.array(PlayerSchema).parse(bodyData);
    })
}

export async function removePlayer(token: string, campaignID: string): Promise<void> {
  const url = apiPrefix + `/api/v1/campaigns/${campaignID}/players`;
  // TODO: maybe pass a query parameter or something instead of doing a body? check this
  return await fetch(url, {
    method: 'DELETE',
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

// TODO: Implement if null code
export async function addPlayer(token: string, code?: string): Promise<void> {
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

