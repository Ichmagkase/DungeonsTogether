package postgres

import (
	"context"
	"log"

	"dungeonstogether.com/internal/domain"
	"github.com/jackc/pgx/v5/pgxpool"
)

type UserRepo struct {
	DB *pgxpool.Pool
}

func NewUserRepo(db *pgxpool.Pool) *UserRepo {
	return &UserRepo{DB: db}
}

func (r *UserRepo) CreateUser(ctx context.Context, u domain.User) error {
	log.Printf("Creating user")
	q := `
		INSERT INTO users (user_id, display_name) VALUES ($1, $2);
	`
	tag, err := r.DB.Exec(ctx, q, u.UserID, u.DisplayName)
	if err != nil {
		log.Println("user-repo.go: Bad DB Exec", err)
		return err
	}
	rows := tag.String()
	log.Printf("User created. Rows Affected: %s", rows)
	return nil
}

func (r *UserRepo) GetUserByID(ctx context.Context, id string) (domain.User, error) {
	var u domain.User
	q := `
		SELECT * FROM users WHERE user_id=$1
	`
	res := r.DB.QueryRow(ctx, q, id)
	err := res.Scan(&u.UserID)
	if err != nil {
		return domain.User{}, err
	}
	log.Print(u)

	return u, nil
}
