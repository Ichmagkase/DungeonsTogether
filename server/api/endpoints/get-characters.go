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
	if u, ok := middleware.GetUIDKey(r.Context()); ok {
		characterList, err := h.Repo.GetCampaignCharactersByUserID(context.Background(), u, campaignID)
		if err != nil {
			log.Println(err)
			http.Error(w, err.Error(), http.StatusInternalServerError)
			return
		}
		log.Println(characterList)
		if err := json.NewEncoder(w).Encode(characterList); err != nil {
			log.Println(err)
			http.Error(w, err.Error(), http.StatusInternalServerError)
		}
	} else {
		log.Println("get-characters.go: Error strict casting uid to string")
	}
}
