package domain

import "context"

type User struct {
	UserID string `json:"user-id"`
}

type UserRepository interface {
	CreateUser(ctx context.Context, u User) error             // MakeUser
	GetUserByID(ctx context.Context, id string) (User, error) // TODO: GetUserBySession
}
