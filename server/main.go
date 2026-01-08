package main

import (
	"context"
	"log"
	"os"

	"dungeonstogether.com/api"
	"github.com/jackc/pgx/v5/pgxpool"
)

func main() {
	pool, err := pgxpool.New(context.Background(), os.Getenv("DATABASE_URL"))
	if err != nil {
		log.Fatal(err)
		return
	}

	s := api.NewServer(pool)
	s.InitializeServer()
}
