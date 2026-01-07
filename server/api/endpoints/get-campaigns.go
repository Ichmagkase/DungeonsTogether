package endpoints

import (
	"context"
	"encoding/json"
	"log"
	"net/http"

	"dungeonstogether.com/api/middleware"
	"dungeonstogether.com/internal/domain"
)

type GetCampaignHandler struct {
	Repo domain.CampaignRepository
}

func (h *GetCampaignHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if u, ok := middleware.GetUIDKey(r.Context()); ok {
		campaignsList, err := h.Repo.GetCampaignsByUserID(context.Background(), u)
		if err != nil {
			log.Println("get-campaigns.go: Error getting campaigns list")
			http.Error(w, "error fetching campaigns", http.StatusInternalServerError)
		}
		if err := json.NewEncoder(w).Encode(campaignsList); err != nil {
			log.Println(err)
			http.Error(w, err.Error(), http.StatusInternalServerError)
			return
		}
		log.Println("Successfully send data from /api/get-campaigns")
	} else {
		log.Println("get-campaigns.go: Error strict casting uid to string")
	}
}
