#!/bin/bash

export GOOGLE_CLOUD_PROJECT="dungeonstogether"
export FIREBASE_AUTH_EMULATOR_HOST="127.0.0.1:9099"
export SERVER_PORT=":8080"
export DATABASE_URL="postgres://postgres:password@localhost:5432"

go run .
