import FormFactory from "@/components/shared/formfactory";
import { useRequiredUser } from "@/context/AuthProvider";
import { CREATE_CHARACTER_FORM_CONFIG } from "@/forms/characters/characters.configs";
import { createCharacter } from "@/services/server/characters";

export default function CharacterCreation({ campaignID, loadCharacters }: { campaignID: string, loadCharacters: () => void }) {
  const user = useRequiredUser();

  const onSubmit = async (data: any) => {
    try {
      console.log(data);
      const token = await user.getIdToken();
      await createCharacter(token, campaignID, data);
      loadCharacters();
    } catch (e) {
      console.error()
    }
  }

  return (
    <div>
      <FormFactory config={CREATE_CHARACTER_FORM_CONFIG} onSubmit={onSubmit} />
    </div>
  )
}
