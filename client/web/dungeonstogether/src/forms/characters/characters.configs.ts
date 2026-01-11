import z from "zod"

const createCharacterSchema = z.object({
  characterName: z.string().min(1, "Must supply a character Name").max(20, "Character name must be no longer than 20 characters"),
  isNPC: z.boolean(),
  isBeast: z.boolean(),
  isPrivate: z.boolean(),
  isInParty: z.boolean(),
})

export const CREATE_CHARACTER_FORM_CONFIG = {
  id: "create-character-form",
  schema: createCharacterSchema,
  fields: [
    {
      name: "characterName",
      label: "Name your character",
      type: "text",
      variant: "fantasy",
      placeholder: "Jimbo James"
    },
    {
      name: "isNPC",
      label: "NPC",
      type: "checkbox",
      variant: "fantasy",
    },
    {
      name: "isBeast",
      label: "Add to Bestiary",
      type: "checkbox",
      variant: "fantasy",
    },
    {
      name: "isPrivate",
      label: "Private (Other players will not be able to see this character if checked private)",
      type: "checkbox",
      variant: "fantasy",
    },
    {
      name: "isInParty",
      label: "Join Party (This character will join the party)",
      type: "checkbox",
      variant: "fantasy",
    }

  ],
  submitText: "Create character"
}
