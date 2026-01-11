/* Package domain defines common domain objects for server */
package domain

import (
	"context"
	"time"
)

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
	StoreCampaignInviteCode(ctx context.Context, campaignID string, code string, expiresAt time.Time) error
	GetCampaignIDByInviteCode(ctx context.Context, code string) (string, error)
	RemoveUserFromCampaign(ctx context.Context, campaignID string, userID string) error
	GetStatSpreadByCampaign(ctx context.Context, campaignID string) ([]byte, error)
	CreateOrUpdateStatSpreadCampaign(ctx context.Context, campaignID string, schema any) error
	GetPlayersByCampaign(ctx context.Context, campaignID string) ([]User, error)
}
