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

	if u, ok := middleware.GetUIDKey(r.Context()); ok {
		log.Println(u)
		user.UserID = u
		h.Repo.CreateUser(context.Background(), user)
	} else {
		log.Println("add-user.go: Error strict casting uid to string")
	}

	// add user to the database via user-id here
	log.Printf("Recieved payload on POST /api/add-user: \n%s", user)
}
