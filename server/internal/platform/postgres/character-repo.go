package postgres

import (
	"context"
	"log"

	"dungeonstogether.com/internal/domain"
	"github.com/jackc/pgx/v5"
	"github.com/jackc/pgx/v5/pgxpool"
)

type CharacterRepo struct {
	DB *pgxpool.Pool
}

func NewCharacterRepo(db *pgxpool.Pool) *CharacterRepo {
	return &CharacterRepo{DB: db}
}

func (r *CharacterRepo) CreateCharacter(ctx context.Context, userID string, schema domain.Character) error {
	q := `
		INSERT INTO characters (character_name, campaign_id, character_owner, is_character_npc, is_character_beast, is_character_private) VALUES ($1, $2, $3, $4, $5, $6) 
	`
	log.Println(schema)
	_, err := r.DB.Exec(ctx, q, schema.CharacterName, schema.CampaignID, userID, schema.IsNPC, schema.IsBeast, schema.IsPrivate)
	if err != nil {
		log.Println("character-repo.go: error adding character to campaign: ", err)
	}
	return nil
}

func (r *CharacterRepo) GetCampaignCharactersByUserID(ctx context.Context, userID string, campaignID string) ([]domain.CharacterPreview, error) {
	q := `
		SELECT character_name, character_bio FROM characters WHERE character_owner = $1 AND campaign_id = $2 AND is_character_beast = 'f';
	`
	res, err := r.DB.Query(ctx, q, userID, campaignID)
	if err != nil {
		log.Println("character-repo.go: error execuring get campaign characteres by userID query")
		return nil, err
	}
	characters, err := pgx.CollectRows(res, pgx.RowToStructByName[domain.CharacterPreview])
	log.Println("Characters available: ", characters)
	if err != nil {
		log.Println("error collecting rows")
		return nil, err
	}
	return characters, nil
}
