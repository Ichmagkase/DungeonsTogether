package postgres

import (
	"context"
	"log"
	"time"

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

func (r *CampaignRepo) StoreCampaignInviteCode(ctx context.Context, campaignID string, code string, expiresAt time.Time) error {
	q := `
		INSERT INTO campaign_invites (invite_code, expires_at, campaign_id) VALUES ($1, $2, $3);
	`

	_, err := r.DB.Exec(ctx, q, code, expiresAt, campaignID)
	if err != nil {
		log.Println("campaign-repo.go: error executing query:", err)
		return err
	}
	return nil
}

func (r *CampaignRepo) CreateCampaign(ctx context.Context, campaign domain.Campaign) error {
	var campaignID string
	// Create the Campaign
	q := `
		INSERT INTO campaign (campaign_name, campaign_description, campaign_owner_id) VALUES ($1, $2, $3) RETURNING campaign_id;
	`
	row := r.DB.QueryRow(ctx, q, campaign.CampaignName, campaign.CampaignDescription, campaign.CampaignOwnerID)
	err := row.Scan(&campaignID)
	if err != nil {
		log.Println("campaign-repo.go: error creating campaign: ", err)
		return err
	}

	// Add the user to the campaign as owner
	q = `
		INSERT INTO campaign_members (user_id, campaign_id, status) VALUES ($1, $2, 'owner');
	`
	_, err = r.DB.Exec(ctx, q, campaign.CampaignOwnerID, campaignID)
	if err != nil {
		log.Println("campaign-repo.go: error adding owner to campaign: ", err)
		return err
	}

	// Create a default ruleset for the campaign
	q = `
		INSERT INTO campaign_rulesets (campaign_id) VALUES ($1);
	`
	_, err = r.DB.Exec(ctx, q, campaignID)
	if err != nil {
		log.Println("campaign-repo.go: error creating campaign ruleset: ", err)
		return err
	}

	return nil
}

func (r *CampaignRepo) GetCampaignsByUserID(ctx context.Context, userID string) ([]domain.Campaign, error) {
	q := `
		SELECT 
			campaign.campaign_id, 
			campaign_name, 
			campaign_description, 
			last_session, 
			campaign_status, 
			campaign_owner_id 
		FROM campaign_members 
		JOIN campaign ON campaign_members.campaign_id = campaign.campaign_id 
		WHERE user_id = $1;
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

// TODO: ADJUST QUERY INSTEAD OF SCAN PARAMS
func (r *CampaignRepo) GetCampaignIDByInviteCode(ctx context.Context, code string) (string, error) {
	var c string
	q := `
		SELECT * FROM campaign_invites WHERE invite_code = $1;
	`
	res := r.DB.QueryRow(ctx, q, code)
	err := res.Scan(nil, nil, &c)
	if err != nil {
		return "", err
	}
	return c, nil
}

func (r *CampaignRepo) GetCampaignByID(ctx context.Context, campaignID string) (domain.Campaign, error) {
	q := `
		SELECT * FROM campaign WHERE campaign_id=$1
	`
	row, err := r.DB.Query(ctx, q, campaignID)
	if err != nil {
		log.Println("campaign-repo.go: Error collecting campaign by ID: ", err)
	}
	c, err := pgx.CollectOneRow(row, pgx.RowToStructByName[domain.Campaign])
	// err := res.Scan(&c)
	if err != nil {
		log.Println("campaign-repo.go: ", err)
		return domain.Campaign{}, err
	}

	return c, nil
}

func (r *CampaignRepo) AddUserToCampaign(ctx context.Context, campaignID string, userID string) error {
	q := `
		INSERT INTO campaign_members (user_id, campaign_id) VALUES ($1, $2);
	`
	_, err := r.DB.Exec(ctx, q, userID, campaignID)
	if err != nil {
		log.Println("campaign-repo.go: error adding member to campaign: ", err)
		return err
	}

	return nil
}

func (r *CampaignRepo) RemoveUserFromCampaign(ctx context.Context, campaignID string, userID string) error {
	q := `
		DELETE FROM campaign_members WHERE user_id=$1 AND campaign_id=$2
	`
	_, err := r.DB.Exec(ctx, q, userID, campaignID)
	if err != nil {
		log.Println("campaign-repo.go: error removing member to campaign: ", err)
		return err
	}

	return nil
}

func (r *CampaignRepo) CreateOrUpdateStatSpreadCampaign(ctx context.Context, campaignID string, schema any) error {
	q := `
		INSERT INTO campaign_rulesets (campaign_id, stat_schema) 
		VALUES ($1, $2)
		ON CONFLICT (campaign_id)
		DO UPDATE SET stat_schema = EXCLUDED.stat_schema;
	`
	_, err := r.DB.Exec(ctx, q, campaignID, schema)
	if err != nil {
		log.Println("campaign-repo.go: error executing query")
		return err
	}

	return nil
}

func (r *CampaignRepo) GetStatSpreadByCampaign(ctx context.Context, campaignID string) ([]byte, error) {
	var statSchema []byte
	q := `
		SELECT stat_schema FROM campaign_rulesets WHERE campaign_id = $1
	`
	res := r.DB.QueryRow(ctx, q, campaignID)
	err := res.Scan(&statSchema)
	if err != nil {
		log.Println("campaign-repo.go: error getting stat spread for campaign: ", err)
		return nil, err
	}

	return statSchema, nil
}

func (r *CampaignRepo) GetPlayersByCampaign(ctx context.Context, campaignID string) ([]domain.User, error) {
	q := `
		SELECT users.user_id, users.display_name FROM campaign_members JOIN users ON users.user_id = campaign_members.user_id WHERE campaign_id=$1;
	`
	res, err := r.DB.Query(ctx, q, campaignID)
	if err != nil {
		log.Println("campaign-repo.go: error getting players from campaign")
		return nil, err
	}
	playerList, err := pgx.CollectRows(res, pgx.RowToStructByName[domain.User])
	if err != nil {
		log.Println("campaign-repo.go: error getting playerList from data: ", err)
	}

	return playerList, nil
}
