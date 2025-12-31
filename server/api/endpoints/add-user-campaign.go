package endpoints

import (
	"encoding/json"
	"log"
	"net/http"

	"dungeonstogether.com/internal/domain"
)

type AddUserCampaignHandler struct {
	Repo domain.CampaignRepository
}

func (h *AddUserCampaignHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	// Handler logic here
	type AddUserCampaignRequest struct {
		UserID     string `json:"user-id"`
		CampaignID string `json:"campaign-id"`
	}

	var req AddUserCampaignRequest

	// Figure out how to decode user separately?
	// var user domain.User

	// This method should only really need to expect a campaignID and a userID

	err := json.NewDecoder(r.Body).Decode(&req)
	if err != nil {
		http.Error(w, "Invalid JSON body", http.StatusBadRequest)
		log.Println("add-user-campaign.go: Invalid JSON body recieved: ", err)
	}

	// Close body stream after done
	defer func() {
		err := r.Body.Close()
		if err != nil {
			log.Fatal("add-user-campaign. BAD CLOSE: Error closing request body: ", err)
		}
	}()

	log.Printf("Recieved payload on POST /api/create-campaign: \n%s", req)
}
