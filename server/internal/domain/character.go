package domain

import (
	"context"
)

type CharacterPreview struct {
	CharacterName string
	CharacterBio  string
}

type Character struct {
	CharacterName        string `json:"character-name"`
	CharacterDescription string `json:"character-description"`
	CampaignID           string `json:"campaign-id"`
	IsNPC                bool   `json:"is-npc"`
	IsBeast              bool   `json:"is-beast"`
	IsPrivate            bool   `json:"is-private"`
	IsInParty            bool   `json:"is-in-party"`
}

type CharacterRepository interface {
	CreateCharacter(ctx context.Context, userID string, schema Character) error
	GetCampaignCharactersByUserID(ctx context.Context, userID string, campaignID string) ([]CharacterPreview, error)
}
