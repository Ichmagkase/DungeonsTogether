package endpoints

import (
	"context"
	"encoding/json"
	"log"
	"net/http"

	"dungeonstogether.com/internal/domain"
)

type GetPlayersByCampaign struct {
	Repo domain.CampaignRepository
}

func (h *GetPlayersByCampaign) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	campaignID := r.PathValue("campaignID")
	playerList, err := h.Repo.GetPlayersByCampaign(context.Background(), campaignID)
	if err != nil {
		log.Println("get-user-by-campaign.go: ", err)
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	log.Println(playerList)
	if err := json.NewEncoder(w).Encode(playerList); err != nil {
		log.Println("get-user-by-campaign.go: ", err)
		http.Error(w, err.Error(), http.StatusInternalServerError)
	}
}
