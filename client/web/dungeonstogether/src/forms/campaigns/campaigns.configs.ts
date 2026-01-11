import z from "zod"

export const createCampaignSchema = z.object({
  campaignName: z.string().min(1, "Must supply a campaign name").max(50, "Campaign name must not be longer than 50 characters"),
  campaignDescription: z.string().min(1, "Must supply a campaign description").max(500, "Campaign description must be no longer than 500 characters"),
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
  code: z.string().min(6, "Expected 6 characters").max(6, "Expected 6 characters"),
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
  ],
  submitText: "Join campaign"
}

export const STAT_SPREAD_SCHEMA_CONFIG = {
  id: "stat-spread-schema-form",
  schema: z.object({}),
  fields: [{}],
}
