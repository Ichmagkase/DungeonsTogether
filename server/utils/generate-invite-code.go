package utils

import (
	"math/rand"
	"time"
)

type InviteCodeWithExpiration struct {
	Code      string
	ExpiresAt time.Time
}

const charset = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"

func GenerateNewInviteCode() InviteCodeWithExpiration {
	code := make([]byte, 6)
	for i := range code {
		code[i] = charset[rand.Intn(len(charset))]
	}
	expiresAt := time.Now().Add(30 * time.Minute).UTC().Truncate(time.Microsecond)
	return InviteCodeWithExpiration{
		Code:      string(code),
		ExpiresAt: expiresAt,
	}
}
