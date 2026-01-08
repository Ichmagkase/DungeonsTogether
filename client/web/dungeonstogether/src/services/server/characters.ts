import { apiPrefix } from "./config";

export interface characterPreview {
  characterName: string
  characterBio: string
}

// TODO: You can just expect to pull a character, then only use some fields
export async function getCharacters(token: string, campaignID: string): Promise<characterPreview[]> {
  console.log("campaignID after: ", campaignID);
  const characterPreviewList: characterPreview[] = [];
  const url = apiPrefix + `/api/v1/campaigns/${campaignID}/characters`;
  return await fetch(url, {
    method: 'GET',
    headers: {
      'Content-type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
  })
    .then(async (response) => {
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      const bodyData = await response.json();
      if (bodyData.length == 0) return [];
      console.log("body data: ", bodyData[0].CharacterName);
      for (const character of bodyData) {
        characterPreviewList.push({ characterName: character.CharacterName, characterBio: character.CharacterDescription })
      }
      console.log(characterPreviewList)
      return characterPreviewList;
    })
}

export async function createCharacter(token: string, campaignID: string, newCharacter: any) {
  const url = apiPrefix + `/api/v1/campaigns/${campaignID}/characters`
  return await fetch(url, {
    method: 'POST',
    headers: {
      'Content-type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify({
      "campaign-id": campaignID,
      "character-name": newCharacter.characterName,
      "is-npc": newCharacter.isNPC,
      "is-beast": newCharacter.isBeast,
      "is-private": newCharacter.isPrivate,
      "is-in-party": newCharacter.isInParty
    })
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      console.log("Character created sucessfully");
    })
}



