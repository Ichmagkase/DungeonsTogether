package endpoints

import (
	"context"
	"encoding/json"
	"log"
	"net/http"

	"dungeonstogether.com/api/middleware"
	"dungeonstogether.com/internal/domain"
)

type GetCharacterHandler struct {
	Repo domain.CharacterRepository
}

func (h *GetCharacterHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	campaignID := r.PathValue("campaignID")
	u, ok := middleware.GetUIDKey(r.Context())
	if !ok {
		log.Println("get-characters.go: Error strict casting uid to string")
	}
	characterList, err := h.Repo.GetCampaignCharactersByUserID(context.Background(), u, campaignID)
	if err != nil {
		log.Println("get-characters.go: ", err)
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	if err := json.NewEncoder(w).Encode(characterList); err != nil {
		log.Println("get-characters.go: ", err)
		http.Error(w, err.Error(), http.StatusInternalServerError)
	}
}
