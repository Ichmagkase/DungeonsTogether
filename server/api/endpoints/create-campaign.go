package endpoints

import (
	"context"
	"encoding/json"
	"log"
	"net/http"

	"dungeonstogether.com/api/middleware"
	"dungeonstogether.com/internal/domain"
)

type CreateCampaignHandler struct {
	Repo domain.CampaignRepository
}

// CampaignDTO used instead of domain object directly to prevent accidental mapping of invalid data
type CampaignDTO struct {
	CampaignName        string `json:"campaign-name"`
	CampaignDescription string `json:"campaign-description"`
}

func (h *CreateCampaignHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	var campaign CampaignDTO
	err := json.NewDecoder(r.Body).Decode(&campaign)
	if err != nil {
		http.Error(w, "Invalid JSON body", http.StatusBadRequest)
		log.Println(err)
		return
	}

	uid, ok := middleware.GetUIDKey(r.Context())
	if !ok {
		http.Error(w, "Error getting UID", http.StatusInternalServerError)
		log.Println("Error getting uid from context")
		return
	}

	campaignDO := domain.Campaign{
		CampaignName:        campaign.CampaignName,
		CampaignDescription: campaign.CampaignDescription,
		CampaignOwnerID:     uid,
	}

	// Close body stream after done
	defer func() {
		err := r.Body.Close()
		if err != nil {
			log.Fatal("Error closing request body: ", err)
		}
	}()

	h.Repo.CreateCampaign(context.Background(), campaignDO)

	log.Printf("Recieved payload on POST /api/create-campaign: \n%s", campaign)
}
