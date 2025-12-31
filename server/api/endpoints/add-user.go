/* Package endpoints sets up and handles on endpoints */
package endpoints

import (
	"context"
	"encoding/json"
	"log"
	"net/http"

	"dungeonstogether.com/internal/domain"
)

type AddUserHandler struct {
	Repo domain.UserRepository
}

func (h *AddUserHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	var user domain.User

	// Marshal JSON into UserRequest
	err := json.NewDecoder(r.Body).Decode(&user)
	if err != nil {
		http.Error(w, "Invalid JSON body", http.StatusBadRequest)
		log.Println("Invalid JSON body: ", err)
		return
	}

	// Close body stream after done
	defer func() {
		err := r.Body.Close()
		if err != nil {
			log.Fatal("add-user.go. BAD CLOSE: Error closing request body: ", err)
		}
	}()

	// add user to the database via user-id here
	h.Repo.CreateUser(context.Background(), user)

	log.Printf("Recieved payload on POST /api/add-user: \n%s", user)
}
