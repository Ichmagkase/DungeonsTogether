package domain

import "context"

type Campaign struct {
	CampaignID          string `json:"campaign-id"`
	CampaignName        string `json:"campaign-name"`
	CampaignDescription string `json:"campaign-description"`
	LastSession         string `json:"last-session"`
	CampaignStatus      string `json:"campaign-status"`
	CampaignOwnerID     string `json:"campaign-owner-id"`
}

type CampaignRepository interface {
	CreateCampaign(ctx context.Context, campaign Campaign) error
	GetCampaignByID(ctx context.Context, campaignID string) (Campaign, error)
	GetCampaignsByUserID(ctx context.Context, userID string) ([]Campaign, error)
	AddUserToCampaign(ctx context.Context, campaignID string, userID string) error
}
