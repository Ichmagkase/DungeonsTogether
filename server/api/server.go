/* Package api provideshttp server primatives */
package api

import (
	"context"
	"log"
	"net/http"
	"os"

	"dungeonstogether.com/api/endpoints"
	"dungeonstogether.com/internal/platform/postgres"
	"github.com/jackc/pgx/v5/pgxpool"
)

func InitializeServer() {
	// initialize the dependency and inject them here
	pool, err := pgxpool.New(context.Background(), os.Getenv("DATABASE_URL"))
	if err != nil {
		log.Fatal(err)
		return
	}
	userRepo := postgres.NewUserRepo(pool)
	campaignRepo := postgres.NewCampaignRepo(pool)

	mux := http.NewServeMux()
	mux.Handle("POST /api/add-user", &endpoints.AddUserHandler{
		Repo: userRepo,
	})
	mux.Handle("POST /api/add-user-campaign", &endpoints.AddUserCampaignHandler{
		Repo: campaignRepo,
	})
	mux.Handle("POST /api/create-campaign", &endpoints.CreateCampaignHandler{
		Repo: campaignRepo,
	})
	log.Println("Server initialized")
	if err := http.ListenAndServe(":8080", mux); err != nil {
		log.Fatal(err)
	}
	log.Fatal(http.ListenAndServe(":8080", mux))
}
