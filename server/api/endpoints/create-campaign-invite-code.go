package endpoints

import (
	"context"
	"encoding/json"
	"log"
	"net/http"

	"dungeonstogether.com/internal/domain"
	"dungeonstogether.com/utils"
)

type CreateCampaignInviteCodeHandler struct {
	Repo domain.CampaignRepository
}

type CreateInviteCodeDTO struct {
	CampaignID string `json:"campaign-id"`
}

type CreateInviteCodeResponse struct {
	InviteCode string `json:"invite-code"`
	ExpiresAt  string `json:"expires-at"`
}

func (h *CreateCampaignInviteCodeHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	var campaignInviteCode CreateInviteCodeDTO
	err := json.NewDecoder(r.Body).Decode(&campaignInviteCode)
	if err != nil {
		http.Error(w, "Invalid JSON body", http.StatusBadRequest)
		log.Println(err)
		return
	}
	log.Println(campaignInviteCode)
	campaignID := campaignInviteCode.CampaignID
	code := utils.GenerateNewInviteCode()
	h.Repo.StoreCampaignInviteCode(context.Background(), campaignID, code.Code, code.ExpiresAt)

	log.Println(code.Code)
	log.Println(code.ExpiresAt)
	resp := CreateInviteCodeResponse{
		InviteCode: code.Code,
		ExpiresAt:  code.ExpiresAt.String(),
	}

	if err := json.NewEncoder(w).Encode(resp); err != nil {
		log.Println("create-campaign-invite-code.go: Unable to encode response body")
		return
	}
}
