package endpoints

import (
	"context"
	"encoding/json"
	"log"
	"net/http"

	"dungeonstogether.com/api/middleware"
	"dungeonstogether.com/internal/domain"
)

type LeaveCampaignHandler struct {
	Repo domain.CampaignRepository
}

type LeaveCampaignDTO struct {
	CampaignID string `json:"campaign-id"`
}

func (h *LeaveCampaignHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	var leaveCampaign LeaveCampaignDTO
	log.Println("ping pong!")

	err := json.NewDecoder(r.Body).Decode(&leaveCampaign)
	if err != nil {
		http.Error(w, "Invalid JSON body", http.StatusBadRequest)
		log.Println("leave-campaign.go: ", err)
		return
	}
	userID, ok := middleware.GetUIDKey(r.Context())
	if !ok {
		log.Println("leave-campaign.go: unable to remove user from campaign")
		return
	}

	err = h.Repo.RemoveUserFromCampaign(context.Background(), leaveCampaign.CampaignID, userID)
	if err != nil {
		log.Println("leave-campaign.go: ", err)
	}
}
