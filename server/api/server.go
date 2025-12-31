/* Package api provides http server primatives */
package api

import (
	"context"
	"fmt"
	"log"
	"net/http"
	"os"
	"slices"
	"strings"

	"dungeonstogether.com/api/endpoints"
	"dungeonstogether.com/internal/platform/postgres"
	firebase "firebase.google.com/go/v4"
	"github.com/jackc/pgx/v5/pgxpool"
)

func corsMiddleware(next http.Handler) http.Handler {
	log.Println("cors middleware hit")
	allowedOrigins := []string{"http://localhost:5173", "https://127.0.0.1:5173", "http://localhost:5000", "https://dungeonstogether.web.app"}
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		origin := strings.TrimSpace(strings.TrimSuffix(r.Referer(), "/"))
		log.Println("origin: ", origin)
		if slices.Contains(allowedOrigins, origin) {
			w.Header().Set("Access-Control-Allow-Origin", origin)
		}
		w.Header().Set("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
		w.Header().Set("Access-Control-Allow-Headers", "Content-Type, Authorization")

		// Pass pre-flight checks
		if r.Method == "OPTIONS" {
			w.WriteHeader(http.StatusOK)
			return
		}
		next.ServeHTTP(w, r)
	})
}

func authMiddleware(next http.Handler) http.Handler {
	log.Println("auth middleware hit")
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		auth := r.Header["Authorization"]

		if auth == nil {
			w.WriteHeader(http.StatusUnauthorized)
			log.Fatal("Error initializing app: Status Unauthortized")
			return
		}
		bearerToken := strings.TrimSpace(strings.TrimPrefix(auth[0], "Bearer"))

		fmt.Println("DEBUG: Emulator host: ", os.Getenv("FIREBASE_AUTH_EMULATOR_HOST"))
		app, err := firebase.NewApp(context.Background(), nil)
		if err != nil {
			w.WriteHeader(http.StatusInternalServerError)
			log.Fatal("Error initializing app:", err)
			return
		}

		client, err := app.Auth(context.Background())
		if err != nil {
			w.WriteHeader(http.StatusInternalServerError)
			log.Fatal("Error initializing app:", err)
			return
		}

		_, err = client.VerifyIDToken(context.Background(), bearerToken)
		if err != nil {
			w.WriteHeader(http.StatusForbidden)
			log.Fatal("Error initialilzing app:", err)
			return
		}

		next.ServeHTTP(w, r)
	})
}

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
	log.Println("Configuring handler with middleware")
	handler := corsMiddleware(authMiddleware(mux))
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
	if err := http.ListenAndServe(os.Getenv("SERVER_PORT"), handler); err != nil {
		log.Fatal(err)
	}
	log.Fatal(http.ListenAndServe(os.Getenv("SERVER_PORT"), handler))
}
