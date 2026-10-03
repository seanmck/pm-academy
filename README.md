# Azure Cloud Native PM Academy

AI-powered product management training platform. Delivers a structured 5-module PM fundamentals curriculum with lessons, diagrams, videos, quizzes, and an AI coaching chatbot — all personalized to the learner's industry and domain.

## Features

- **5 modules, 15 lessons** covering PM fundamentals: The PM Role, Discovery & Research, Prioritization, Metrics & Outcomes, Strategy & Roadmapping
- **AI personalization** — rewrites all lesson content and exercises for your specific domain using Claude Sonnet 4
- **AI coach** — interactive chatbot that gives domain-aware feedback on exercises
- **Progress tracking** — persistent lesson completion and quiz scores
- **15 inline SVG diagrams** — one per lesson, visualizing key concepts
- **9 curated YouTube videos** from Product School, Y Combinator, Marty Cagan, and more

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React + Vite + TypeScript |
| Backend | Node.js + Express + TypeScript |
| Database | PostgreSQL |
| Auth | Microsoft Entra ID SSO (MSAL) |
| AI | Anthropic API (Claude Sonnet 4) |
| Deployment | AKS (Kubernetes) |

## Project Structure

```
packages/
├── shared/     # Course data, TypeScript types, video metadata
├── api/        # Express API proxy (auth, rate limiting, Anthropic API)
└── frontend/   # React SPA (components, diagrams, MSAL auth)
k8s/            # Kubernetes manifests
```

## Local Development

### Prerequisites

- Node.js 20+
- PostgreSQL (local instance or Docker)
- An [Anthropic API key](https://console.anthropic.com/)

### Option 1: Docker Compose (recommended)

```bash
cp .env.example .env
# Edit .env and set ANTHROPIC_API_KEY

npm run docker:up
```

App runs at `http://localhost:3000`. Auth is disabled — no Entra ID setup needed.

### Option 2: Without Docker

Start a local PostgreSQL, then:

```bash
cp .env.example .env
# Edit .env: set ANTHROPIC_API_KEY and DATABASE_URL

npm install

# Set env vars for the API
export AUTH_DISABLED=true
export DATABASE_URL=postgres://pm_academy:localdev@localhost:5432/pm_academy
export ANTHROPIC_API_KEY=sk-ant-...

npm run dev
```

- Frontend: `http://localhost:5173` (Vite dev server, proxies `/api` to the API)
- API: `http://localhost:3001`

## Production Deployment (AKS)

### Azure Resources Required

1. **AKS cluster** with nginx ingress controller
2. **Azure Database for PostgreSQL**
3. **Entra ID app registration** — copy the client ID and tenant ID

### Deploy

1. Update `k8s/config.yaml` with your tenant ID, client ID, database URL, and Anthropic API key
2. Build and push container images:
   ```bash
   docker build -f Dockerfile.frontend \
     --build-arg VITE_AZURE_CLIENT_ID=<your-client-id> \
     --build-arg VITE_AZURE_TENANT_ID=<your-tenant-id> \
     -t <your-registry>/pm-academy-frontend .

   docker build -f Dockerfile.api -t <your-registry>/pm-academy-api .
   ```
3. Update image references in `k8s/*-deployment.yaml`
4. Apply manifests:
   ```bash
   kubectl apply -f k8s/
   ```

## Environment Variables

| Variable | Where | Required | Description |
|----------|-------|----------|-------------|
| `ANTHROPIC_API_KEY` | API | Yes | Anthropic API key for personalization and coaching |
| `ANTHROPIC_MODEL` | API | No | Anthropic model ID (defaults to `claude-sonnet-5-5`) |
| `DATABASE_URL` | API | Yes | PostgreSQL connection string |
| `AUTH_DISABLED` | API | No | Set `true` to skip JWT validation (local dev only) |
| `AZURE_TENANT_ID` | API | Prod | Entra ID tenant ID |
| `AZURE_CLIENT_ID` | API | Prod | Entra ID app client ID |
| `VITE_AUTH_DISABLED` | Frontend | No | Set `true` to skip MSAL login (local dev only) |
| `VITE_AZURE_TENANT_ID` | Frontend | Prod | Entra ID tenant ID |
| `VITE_AZURE_CLIENT_ID` | Frontend | Prod | Entra ID app client ID |

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/health` | GET | Health check (no auth) |
| `/api/profile` | GET | Get user profile |
| `/api/profile` | PUT | Set/update domain |
| `/api/progress` | GET | Get all progress entries |
| `/api/progress/:lessonId` | PUT | Mark lesson complete or save quiz score |
| `/api/personalized` | GET | Get cached personalized content |
| `/api/personalize` | POST | Personalize a single lesson |
| `/api/coach` | POST | Send a message to the AI coach |

## Rate Limits

| Limit | Value |
|-------|-------|
| Coach messages per hour | 30 |
| Coach messages per day | 100 |
| Personalization calls per day | 20 |
| Max message length | 2,000 characters |
| Max conversation history | 20 messages |
