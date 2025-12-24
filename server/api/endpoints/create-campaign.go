package endpoints

import (
	"context"
	"encoding/json"
	"log"
	"net/http"

	"dungeonstogether.com/internal/domain"
)

type CreateCampaignHandler struct {
	Repo domain.CampaignRepository
}

func (h *CreateCampaignHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	var campaign domain.Campaign
	err := json.NewDecoder(r.Body).Decode(&campaign)
	if err != nil {
		http.Error(w, "Invalid JSON body", http.StatusBadRequest)
		log.Fatal(err)
	}

	// Close body stream after done
	defer func() {
		err := r.Body.Close()
		if err != nil {
			log.Fatal("Error closing request body: ", err)
		}
	}()

	h.Repo.CreateCampaign(context.Background(), campaign)

	log.Printf("Recieved payload on POST /api/create-campaign: \n%s", campaign)
}
