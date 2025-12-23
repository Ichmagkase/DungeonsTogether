package database

import (
	"context"
	"log"
	"os"

	"github.com/jackc/pgx/v5"
)

func connect() (*pgx.Conn, error) {
	conn, err := pgx.Connect(context.Background(), os.Getenv("DATABASE_URL"))
	if err != nil {
		return nil, err
	}
	return conn, err
}

func query(conn *pgx.Conn, q string) pgx.Rows {
	rows, err := conn.Query(context.Background(), q)
	if err != nil {
		log.Fatal(err)
	}
	defer rows.Close()
	return rows
}
