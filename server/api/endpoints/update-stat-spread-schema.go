package endpoints

import (
	"context"
	"encoding/json"
	"log"
	"net/http"

	"dungeonstogether.com/internal/domain"
)

type UpdateStatSpreadSchemaHandler struct {
	Repo domain.CampaignRepository
}

type StatSpreadSchemaDTO struct {
	CampaignID       string           `json:"campaign-id"`
	StatSpreadSchema []map[string]any `json:"stat-spread-schema"`
}

func (h *UpdateStatSpreadSchemaHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	var statSpreadSchema StatSpreadSchemaDTO
	err := json.NewDecoder(r.Body).Decode(&statSpreadSchema)
	if err != nil {
		log.Println("update-stat-spread-schema.go: Error decoding body: ", err)
		http.Error(w, "Invalid JSON body", http.StatusBadRequest)
	}
	log.Println(statSpreadSchema.StatSpreadSchema)
	h.Repo.CreateOrUpdateStatSpreadCampaign(context.Background(), statSpreadSchema.CampaignID, statSpreadSchema.StatSpreadSchema)
}
