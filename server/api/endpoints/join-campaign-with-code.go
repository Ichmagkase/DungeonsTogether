package endpoints

import (
	"context"
	"encoding/json"
	"log"
	"net/http"

	"dungeonstogether.com/api/middleware"
	"dungeonstogether.com/internal/domain"
)

type JoinCampaignWithCodeHandler struct {
	Repo domain.CampaignRepository
}

type JoinCampaignWithCodeDTO struct {
	Code string `json:"code"`
}

func (h *JoinCampaignWithCodeHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	var joinCampaignWithCode JoinCampaignWithCodeDTO

	err := json.NewDecoder(r.Body).Decode(&joinCampaignWithCode)
	if err != nil {
		http.Error(w, "Invalid JSON body", http.StatusBadRequest)
		log.Println(err)
		return
	}

	// Check if code is valid
	code := joinCampaignWithCode.Code
	campaignID, err := h.Repo.GetCampaignIDByInviteCode(context.Background(), code)
	if err != nil {
		// http error
		log.Println(err)
		return
	}

	// Add user to campaign
	userID, ok := middleware.GetUIDKey(r.Context())
	if !ok {
		// http error and log
		log.Println("join-campaign-with-code.go: unable to add user to campaign")
		return
	}

	err = h.Repo.AddUserToCampaign(context.Background(), campaignID, userID)
	if err != nil {
		log.Println("join-campaign-with-code.go: ", err)
	}
}
