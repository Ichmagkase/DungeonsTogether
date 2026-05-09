# DungeonsTogether

A web platform for playing, organizing, and tracking Dungeons & Dragons campaigns. Players can create and join campaigns, manage characters, configure stat schemas, and generate invite codes.

---

## Architecture

```
DungeonsTogether/
├── client/web/dungeonstogether/   # React frontend
├── server/                        # Go backend API
├── terraform/                     # GCP infrastructure (IaC)
├── dev/                           # Local development scripts
└── firebase.json                  # Firebase hosting + emulator config
```

### Frontend — React + TypeScript + Vite

Located in `client/web/dungeonstogether/`.

| Tool | Purpose |
|---|---|
| React 19 + TypeScript | UI framework |
| Vite | Build tool and dev server |
| Tailwind CSS | Styling |
| React Router v7 | Client-side routing |
| React Hook Form + Zod | Form state and validation |
| Firebase JS SDK | Authentication (Google + email/password) |
| Lucide React / React Icons | Icons |

Firebase Auth handles user authentication. On login, the client obtains a Firebase ID token and sends it as a `Bearer` token on all API requests.

### Backend — Go

Located in `server/`.

| Tool | Purpose |
|---|---|
| Go standard `net/http` | HTTP server and routing |
| `pgx/v5` | PostgreSQL driver with connection pooling |
| Firebase Admin SDK | Server-side JWT verification |

The server exposes a REST API under `/api/v1/`. Every request passes through `AuthMiddleware`, which verifies the Firebase ID token, and `CorsMiddleware`. The server reads two environment variables: `DATABASE_URL` and `SERVER_PORT`.

**API endpoints:**

| Method | Path | Description |
|---|---|---|
| `POST` | `/api/v1/users` | Create user |
| `GET` | `/api/v1/campaigns` | List campaigns for user |
| `POST` | `/api/v1/campaigns` | Create campaign |
| `GET` | `/api/v1/campaigns/{id}/players` | List players in campaign |
| `POST` | `/api/v1/campaigns/{id}/players` | Add player to campaign |
| `DELETE` | `/api/v1/campaigns/{id}/players` | Leave campaign |
| `POST` | `/api/join-campaign-with-code` | Join campaign via invite code |
| `GET` | `/api/v1/campaigns/{id}/stats` | Get stat schema |
| `PUT` | `/api/v1/campaigns/{id}/stats` | Update stat schema |
| `GET` | `/api/v1/campaigns/{id}/characters` | List characters |
| `POST` | `/api/v1/campaigns/{id}/characters` | Create character |
| `POST` | `/api/v1/campaigns/{id}/invites` | Generate invite code |

### Database — PostgreSQL

Tables: `users`, `campaign`, `campaign_members`, `campaign_invites`, `campaign_rulesets`, `characters`. Schema is in `dev/setup.sql`.

### Infrastructure — Google Cloud Platform (Terraform)

Located in `terraform/`. Provisioned with Terraform.

| Resource | Purpose |
|---|---|
| Cloud Run | Hosts the containerized Go server |
| Artifact Registry | Stores Docker images |
| Secret Manager | Stores the database connection string |
| Firebase Hosting | Serves the built React frontend |

---

## Running Locally

### Prerequisites

- Go 1.21+
- Node.js 18+
- Docker
- Firebase CLI (`npm install -g firebase-tools`)
- `psql` client

### 1. Start PostgreSQL

```bash
docker run -e POSTGRES_PASSWORD=password -p 5432:5432 postgres:latest
```

### 2. Set up the database schema

```bash
cd dev
psql -h localhost -p 5432 -U postgres -f setup.sql
```

### 3. Set environment variables

```bash
source dev/env.sh
# Sets GOOGLE_CLOUD_PROJECT="dungeonstogether"
# Sets FIREBASE_AUTH_EMULATOR_HOST="127.0.0.1:9099"
# Sets SERVER_PORT=":8080"
# Sets DATABASE_URL="postgres://postgres:password@localhost:5432"
```

### 4. Start the Go server

```bash
cd server
go run main.go
```

The API will be available at `http://localhost:8080`.

### 5. Start Firebase Auth emulator

In a separate terminal, from the project root:

```bash
firebase emulators:start
```

The Auth emulator runs on port `9099` and the hosting emulator on port `5000`.

### 6. Start the frontend dev server

In a separate terminal:

```bash
cd client/web/dungeonstogether
npm install
npm run dev
```

The frontend will be available at `http://localhost:5173` (Vite default).

---

## Deployment

### Backend

Build and push the Docker image to GCP Artifact Registry:

```bash
# Build and push
bash dev/containerize_and_push_server.sh

# Apply Terraform to provision/update Cloud Run
bash dev/deploy_infrastructure.sh
```

### Frontend

Build and deploy to Firebase Hosting:

```bash
cd client/web/dungeonstogether
npm run build

firebase deploy --only hosting
```
