package endpoints

import (
	"context"
	"encoding/json"
	"log"
	"net/http"

	"dungeonstogether.com/api/middleware"
	"dungeonstogether.com/internal/domain"
)

type CreateCharacterHandler struct {
	Repo domain.CharacterRepository
}

func (h *CreateCharacterHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	var newCharacter domain.Character
	err := json.NewDecoder(r.Body).Decode(&newCharacter)
	if err != nil {
		http.Error(w, "Invalild JSON body", http.StatusBadRequest)
		log.Println(err)
		return
	}

	uid, ok := middleware.GetUIDKey(r.Context())
	if !ok {
		http.Error(w, "Error getting UID", http.StatusInternalServerError)
		log.Println("Error getting uid from context")
		return
	}

	h.Repo.CreateCharacter(context.Background(), uid, newCharacter)
}
