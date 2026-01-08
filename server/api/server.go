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
	"firebase.google.com/go/v4/auth"
	"github.com/jackc/pgx/v5/pgxpool"
)

type Server struct {
	UserRepo      *postgres.UserRepo
	CampaignRepo  *postgres.CampaignRepo
	CharacterRepo *postgres.CharacterRepo
}

func NewServer(db *pgxpool.Pool) *Server {
	return &Server{
		UserRepo:      postgres.NewUserRepo(db),
		CampaignRepo:  postgres.NewCampaignRepo(db),
		CharacterRepo: postgres.NewCharacterRepo(db),
	}
}

func (s *Server) InitializeServer() {
	handler := s.NewRouteHandler()

	log.Println("Server initialized")
	if err := http.ListenAndServe(os.Getenv("SERVER_PORT"), handler); err != nil {
		log.Fatal(err)
	}
}

func (s *Server) GetAuthClient() (*auth.Client, error) {
	app, err := firebase.NewApp(context.Background(), nil)
	if err != nil {
		log.Println("Error initializing app:", err)
		return nil, err
	}
	client, err := app.Auth(context.Background())
	if err != nil {
		log.Println("Error initializing app auth:", err)
		return nil, err
	}
	return client, nil
}

func (s *Server) NewRouteHandler() http.Handler {
	client, err := s.GetAuthClient()
	if err != nil {
		log.Fatal("server.go: Error initializing auth client", err)
	}

	mux := http.NewServeMux()
	handler := m.CorsMiddleware(m.AuthMiddleware(client, mux))

	// Users
	// Create User
	mux.Handle("POST /api/v1/user", &endpoints.AddUserHandler{
		Repo: s.UserRepo,
	})

	// Campaigns
	// Create Campaign
	mux.Handle("POST /api/v1/campaigns", &endpoints.CreateCampaignHandler{
		Repo: s.CampaignRepo,
	})
	// Get Campaigns
	mux.Handle("GET /api/v1/campaigns", &endpoints.GetCampaignHandler{
		Repo: s.CampaignRepo,
	})

	// Players
	// TODO: Refactor add player endpoints into one endpoint

	// Add Player
	mux.Handle("POST /api/v1/campaigns/{campaignID}/players", &endpoints.AddUserCampaignHandler{
		Repo: s.CampaignRepo,
	})
	// Add Player w/ code
	mux.Handle("POST /api/join-campaign-with-code", &endpoints.JoinCampaignWithCodeHandler{
		Repo: s.CampaignRepo,
	})

	// Delete Player
	mux.Handle("POST /api/v1/leave-campaign", &endpoints.LeaveCampaignHandler{
		Repo: s.CampaignRepo,
	})

	// Stats schema
	// Get Schema
	mux.Handle("GET /api/v1/campaigns/{campaignID}/stats", &endpoints.GetStatSpreadSchemaHandler{
		Repo: s.CampaignRepo,
	})
	// Update Schema
	mux.Handle("PUT /api/v1/campaigns/{campaignID}/stats", &endpoints.UpdateStatSpreadSchemaHandler{
		Repo: s.CampaignRepo,
	})

	// Charactes
	// Create Character
	mux.Handle("POST /api/v1/campaigns/{campaignID}/character-creation", &endpoints.CreateCharacterHandler{
		Repo: s.CharacterRepo,
	})
	// Get Characters
	mux.Handle("GET /api/v1/campaigns/{campaignID}/characters", &endpoints.GetCharacterHandler{
		Repo: s.CharacterRepo,
	})

	// Invites
	mux.Handle("POST /api/vi/campaigns/{campaignID}/invites", &endpoints.CreateCampaignInviteCodeHandler{
		Repo: s.CampaignRepo,
	})

	return handler
}

// func (s *Server) NewRouteHandler() http.Handler {
// 	client, err := s.GetAuthClient()
// 	if err != nil {
// 		log.Fatal("server.go: Error initializing auth client", err)
// 	}
//
// 	mux := http.NewServeMux()
// 	handler := m.CorsMiddleware(m.AuthMiddleware(client, mux))
// 	mux.Handle("POST /api/add-user", &endpoints.AddUserHandler{
// 		Repo: s.UserRepo,
// 	})
// 	mux.Handle("POST /api/add-user-campaign", &endpoints.AddUserCampaignHandler{
// 		Repo: s.CampaignRepo,
// 	})
// 	mux.Handle("POST /api/create-campaign", &endpoints.CreateCampaignHandler{
// 		Repo: s.CampaignRepo,
// 	})
// 	mux.Handle("GET /api/get-campaigns", &endpoints.GetCampaignHandler{
// 		Repo: s.CampaignRepo,
// 	})
// 	mux.Handle("POST /api/create-campaign-invite-code", &endpoints.CreateCampaignInviteCodeHandler{
// 		Repo: s.CampaignRepo,
// 	})
// 	mux.Handle("POST /api/join-campaign-with-code", &endpoints.JoinCampaignWithCodeHandler{
// 		Repo: s.CampaignRepo,
// 	})
// 	mux.Handle("POST /api/leave-campaign", &endpoints.LeaveCampaignHandler{
// 		Repo: s.CampaignRepo,
// 	})
// 	mux.Handle("GET /api/campaigns/{campaignID}/schema", &endpoints.GetStatSpreadSchemaHandler{
// 		Repo: s.CampaignRepo,
// 	})
// 	mux.Handle("POST /api/campaigns/{campaignID}/schema", &endpoints.UpdateStatSpreadSchemaHandler{
// 		Repo: s.CampaignRepo,
// 	})
// 	mux.Handle("POST /api/campaigns/{campaignID}/character-creation", &endpoints.CreateCharacterHandler{
// 		Repo: s.CharacterRepo,
// 	})
// 	mux.Handle("GET /api/campaigns/{campaignID}/characters", &endpoints.GetCharacterHandler{
// 		Repo: s.CharacterRepo,
// 	})
//
// 	return handler
// }
