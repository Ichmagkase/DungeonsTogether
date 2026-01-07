import z from "zod"

export const createCampaignSchema = z.object({
  campaignName: z.string(),
  campaignDescription: z.string(),
})

export const CREATE_CAMPAIGN_FORM_CONFIG = {
  id: "create-campaign-form",
  schema: createCampaignSchema,
  fields: [
    {
      name: "campaignName",
      label: "Name your campaign",
      type: "text",
      variant: "fantasy",
      placeholder: "Great Big Adventure",
    },
    {
      name: "campaignDescription",
      label: "Campaign description/Background (This will be displayed on your campaign's card on the dashboard)",
      type: "text",
      variant: "fantasy",
      placeholder: "An adventure for 4 adventurers awaits in the Kingdom of Big Adventure"
    },
  ],
  submitText: "Create Campaign"
}

export const joinCampaignWithCodeSchema = z.object({
  code: z.string(),
})

export const JOIN_CAMPAIGN_WITH_CODE_CONFIG = {
  id: "join-campaign-with-code-form",
  schema: joinCampaignWithCodeSchema,
  fields: [
    {
      name: "code",
      label: "Join code",
      type: "text",
      variant: "fantasy",
      placeholder: "ABC123"
    }
  ]
}

export const STAT_SPREAD_SCHEMA_CONFIG = {
  id: "stat-spread-schema-form",
  schema: z.object({}),
  fields: [{}],
}
