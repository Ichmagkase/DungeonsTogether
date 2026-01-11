/* Package endpoints sets up and handles on endpoints */
package endpoints

import (
	"context"
	"log"
	"net/http"

	"dungeonstogether.com/api/middleware"
	"dungeonstogether.com/internal/domain"
)

type AddUserHandler struct {
	Repo domain.UserRepository
}

func (h *AddUserHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	var user domain.User

	userID, ok := middleware.GetUIDKey(r.Context())
	if !ok {
		log.Println("add-user.go: Error strict casting uid to string")
	}
	displayName, ok := middleware.GetDisplayName(r.Context())
	if !ok {
		log.Println("add-user.go: Error getting displayName")
	}

	user.UserID = userID
	user.DisplayName = displayName
	h.Repo.CreateUser(context.Background(), user)
}
