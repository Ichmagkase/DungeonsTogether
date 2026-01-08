package middleware

import (
	"log"
	"net/http"
	"slices"
	"strings"
)

func CorsMiddleware(next http.Handler) http.Handler {
	log.Println("CORS run")
	allowedOrigins := []string{"http://localhost:5173", "https://127.0.0.1:5173", "http://localhost:5000", "http://127.0.0.1:5000", "https://dungeonstogether.web.app"}
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		origin := strings.TrimSpace(strings.TrimSuffix(r.Referer(), "/"))
		if slices.Contains(allowedOrigins, origin) {
			w.Header().Set("Access-Control-Allow-Origin", origin)
		}
		w.Header().Set("Access-Control-Allow-Methods", "GET, POST, OPTIONS, DELETE, PUT")
		w.Header().Set("Access-Control-Allow-Headers", "Content-Type, Authorization")

		// Pass pre-flight checks
		if r.Method == "OPTIONS" {
			log.Println("pre-flight checks OPTIONS caught")
			w.WriteHeader(http.StatusOK)
			return
		}
		next.ServeHTTP(w, r)
	})
}
