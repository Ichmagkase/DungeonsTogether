package middleware

import (
	"context"
	"log"
	"net/http"
	"strings"

	"firebase.google.com/go/v4/auth"
)

type uidkey string

const uidKey uidkey = "uid"

func GetUIDKey(ctx context.Context) (string, bool) {
	uid, ok := ctx.Value(uidKey).(string)
	return uid, ok
}

func AuthMiddleware(client *auth.Client, next http.Handler) http.Handler {
	log.Println("Auth run")
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		auth := r.Header["Authorization"]

		if auth == nil {
			w.WriteHeader(http.StatusUnauthorized)
			log.Println("Error initializing app: Status Unauthortized")
			return
		}
		bearerToken := strings.TrimSpace(strings.TrimPrefix(auth[0], "Bearer"))

		token, err := client.VerifyIDToken(context.Background(), bearerToken)
		if err != nil {
			w.WriteHeader(http.StatusForbidden)
			log.Println("Error initialilzing app:", err)
			return
		}

		ctx := context.WithValue(r.Context(), uidKey, token.UID)
		r = r.WithContext(ctx)

		log.Println("Authentication Passed")
		next.ServeHTTP(w, r)
	})
}
