/* Package api provides http server primatives */
package api

import (
	"context"
	"log"
	"net/http"
	"os"

	"dungeonstogether.com/api/endpoints"
	m "dungeonstogether.com/api/middleware"
	"dungeonstogether.com/internal/platform/postgres"
	firebase "firebase.google.com/go/v4"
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
	characterRepo := postgres.NewCharacterRepo(pool)

	app, err := firebase.NewApp(context.Background(), nil)
	if err != nil {
		log.Println("Error initializing app:", err)
		return
	}
	client, err := app.Auth(context.Background())
	if err != nil {
		log.Println("Error initializing app auth:", err)
		return
	}

	mux := http.NewServeMux()
	handler := m.CorsMiddleware(m.AuthMiddleware(client, mux))
	mux.Handle("POST /api/add-user", &endpoints.AddUserHandler{
		Repo: userRepo,
	})
	mux.Handle("POST /api/add-user-campaign", &endpoints.AddUserCampaignHandler{
		Repo: campaignRepo,
	})
	mux.Handle("POST /api/create-campaign", &endpoints.CreateCampaignHandler{
		Repo: campaignRepo,
	})
	mux.Handle("GET /api/get-campaigns", &endpoints.GetCampaignHandler{
		Repo: campaignRepo,
	})
	mux.Handle("POST /api/create-campaign-invite-code", &endpoints.CreateCampaignInviteCodeHandler{
		Repo: campaignRepo,
	})
	mux.Handle("POST /api/join-campaign-with-code", &endpoints.JoinCampaignWithCodeHandler{
		Repo: campaignRepo,
	})
	mux.Handle("POST /api/leave-campaign", &endpoints.LeaveCampaignHandler{
		Repo: campaignRepo,
	})
	mux.Handle("GET /api/campaigns/{campaignID}/schema", &endpoints.GetStatSpreadSchemaHandler{
		Repo: campaignRepo,
	})
	mux.Handle("POST /api/campaigns/{campaignID}/schema", &endpoints.UpdateStatSpreadSchemaHandler{
		Repo: campaignRepo,
	})
	mux.Handle("POST /api/campaigns/{campaignID}/character-creation", &endpoints.CreateCharacterHandler{
		Repo: characterRepo,
	})
	mux.Handle("GET /api/campaigns/{campaignID}/characters", &endpoints.GetCharacterHandler{
		Repo: characterRepo,
	})

	log.Println("Server initialized")
	if err := http.ListenAndServe(os.Getenv("SERVER_PORT"), handler); err != nil {
		log.Fatal(err)
	}
	log.Fatal(http.ListenAndServe(os.Getenv("SERVER_PORT"), handler))
}
