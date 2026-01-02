package postgres

import (
	"context"
	"log"

	"dungeonstogether.com/internal/domain"
	"github.com/jackc/pgx/v5"
	"github.com/jackc/pgx/v5/pgxpool"
)

type CampaignRepo struct {
	DB *pgxpool.Pool
}

func NewCampaignRepo(db *pgxpool.Pool) *CampaignRepo {
	return &CampaignRepo{DB: db}
}

func (r *CampaignRepo) CreateCampaign(ctx context.Context, campaign domain.Campaign) error {
	q := `
		INSERT INTO campaign (campaign_name, campaign_description, campaign_owner_id) VALUES $1 $2 $3
	`

	_, err := r.DB.Exec(ctx, q, campaign.CampaignName, campaign.CampaignDescription, campaign.CampaignOwnerID)
	if err != nil {
		return err
	}
	return nil
}

func (r *CampaignRepo) GetCampaignsByUserID(ctx context.Context, userID string) ([]domain.Campaign, error) {
	q := `
		SELECT * FROM campaign WHERE campaign_owner_id = $1
	`
	res, err := r.DB.Query(ctx, q, userID)
	if err != nil {
		log.Println("campaign-repo.go: Error executing query:", err)
		return nil, err
	}
	c, err := pgx.CollectRows(res, pgx.RowToStructByName[domain.Campaign])
	if err != nil {
		log.Println("campaign-repo.go: Error collecting rows: ", err)
		return nil, err
	}
	return c, nil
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
