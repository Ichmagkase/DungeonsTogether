package api

import (
	"log"
	"net/http"

	"dungeonstogether.com/api/endpoints"
)

func InitializeServer() {
	mux := http.NewServeMux()
	mux.Handle("/api/add-user", &endpoints.AddUserHandler{})
	mux.Handle("/api/add-user-campaign", &endpoints.AddUserCampaignHandler{})
	mux.Handle("/api/create-campaign", &endpoints.CreateCampaignHandler{})
	log.Println("Server initialized")
	if err := http.ListenAndServe(":8080", mux); err != nil {
		log.Fatal(err)
	}
	log.Fatal(http.ListenAndServe(":8080", mux))
}
