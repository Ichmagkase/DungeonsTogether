import { useRequiredUser } from "@/context/AuthProvider"
import CharacterCreation from "../screens/character-creation"
import { useEffect, useState } from "react";
import { getCharacters, type characterPreview } from "@/services/server/characters";
import { useParams } from "react-router-dom";
import { Plus, ChevronLeft, ChevronRight } from 'lucide-react';

interface character {
  characterName: string
  characterDescription: string
}

export default function CharacterWidget({ campaignID }: { campaignID: string }) {
  const user = useRequiredUser();
  const [error, setError] = useState('');
  const params = useParams();
  const [characters, setCharacters] = useState<characterPreview[]>([]);
  const [characterIndex, setCharacterIndex] = useState(0);
  const [addingCharacter, setAddingCharacter] = useState(false);

  // TODO: Handle this data better
  const loadCharacters = async () => {
    const campaignID = params.id
    if (!campaignID) {
      console.error("error getting campaignID");
      return;
    }
    try {
      setCharacterIndex(0);
      setAddingCharacter(false);
      const token = await user.getIdToken();
      setCharacters(await getCharacters(token, campaignID));
      console.log("characters: ", await getCharacters(token, campaignID))
    } catch (e) {
      console.error("error getting characters: ", e);
      setError("Error getting characters");
    }
  }

  useEffect(() => {
    const e = async () => {
      console.log("id: ", campaignID);
      await loadCharacters()
    }
    e();
  }, [])

  return (
    <>
      {!error && characters.length > 0 && (
        <div>
          {characters.length > 0 && (
            <>
              <h2>{characters[characterIndex].characterName}</h2>
              <p>{characters[characterIndex].characterBio}</p>
            </>
          )}
          {characters.length == 0 && (
            <p>You dont have any characters yet! Create a new character to participate in this campaign</p>
          )}
          {characters.length > 1 && (
            <div className="flex space-x-10 justify-center">
              <button onClick={() => { setCharacterIndex(characterIndex - 1) }} disabled={characterIndex <= 0} className="cursor-pointer">
                <ChevronLeft />
              </button>
              <p>{characterIndex + 1} of {characters.length}</p>
              <button onClick={() => { setCharacterIndex(characterIndex + 1) }} disabled={characterIndex >= (characters.length - 1)} className="cursor-pointer">
                <ChevronRight />
              </button>
            </div>
          )}
        </div>
      )}
      {addingCharacter && (
        <div className="space-y-2">
          <CharacterCreation campaignID={campaignID} loadCharacters={loadCharacters} />
          <button className="cursor-pointer bg-(--theme-contrast) w-full" onClick={() => setAddingCharacter(false)}>
            Cancel character creation
          </button>
        </div>
      )}
      {!addingCharacter && (
        <button className="cursor-pointer" onClick={() => setAddingCharacter(true)}>
          <div className="flex space-x-5">
            <label>Create new character </label>
            <Plus />
          </div>
        </button>
      )}
      {error && (
        <span className='text-red-600 font-bold'>{error}</span>
      )}

    </>
  )
}

