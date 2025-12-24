package postgres

import (
	"context"
	"log"

	"dungeonstogether.com/internal/domain"
	"github.com/jackc/pgx/v5/pgxpool"
)

type CampaignRepo struct {
	DB *pgxpool.Pool
}

func NewCampaignRepo(db *pgxpool.Pool) *CampaignRepo {
	return &CampaignRepo{DB: db}
}

func (r *CampaignRepo) CreateCampaign(ctx context.Context, campaign domain.Campaign) error {
	// TODO: Do not need a full campaign Domain object for this transaction (campaign id default).
	// also may need to return campaignID in the future. Reconsider implementation as needed.

	q := `
		INSERT INTO campaign (campaign_name, campaign_owner_id) VALUES $1 $2
	`
	_, err := r.DB.Exec(ctx, q, campaign.CampaignName, campaign.CampaignOwnerID)
	if err != nil {
		return err
	}
	return nil
}

func (r *CampaignRepo) GetCampaignByID(ctx context.Context, campaignID string) (domain.Campaign, error) {
	var c domain.Campaign
	q := `
		SELECT * FROM campaign WHERE campaign_id=$1
	`
	res := r.DB.QueryRow(ctx, q, campaignID)
	err := res.Scan(&c.CampaignID, &c.CampaignOwnerID, &c.CampaignName)
	if err != nil {
		return domain.Campaign{}, err
	}
	log.Print(c)

	return c, nil
}

func (r *CampaignRepo) AddUserToCampaign(ctx context.Context, campaignID string, userID string) error {
	// TODO: Implement adding user to campaign
	return nil
}
