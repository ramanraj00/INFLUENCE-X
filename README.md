N# UpstageX — Creator Discovery API

## Tech Stack
- NestJS (feature-module structure)
- Prisma ORM + PostgreSQL
- JWT Auth (Passport)
- class-validator + class-transformer
- Jest (unit tests)

## Setup

### 1. Clone & Install
```bash
git clone <repo-url>
cd influence-x
npm install
```

### 2. Environment
```bash
echo 'DATABASE_URL="postgresql://<user>@localhost:5432/postgres?sslmode=disable"' > .env
```

### 3. Prisma migrate + seed
```bash
npx prisma migrate dev --name init
npx prisma db seed
```

### 4. Run
```bash
npm run start:dev
```

## API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /auth/login | Get JWT token |

```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"123456"}'
```

### Creators
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /creators | List with filters |
| GET | /creators/:id | Single creator |

Query params: `page`, `limit`, `q`, `niche`, `platform`, `country`, `minFollowers`, `sortBy`, `order`

```bash
# Search
curl "http://localhost:3000/creators?q=tech&niche=TECH&country=INDIA&page=1&limit=10"

# Filter by platform + followers
curl "http://localhost:3000/creators?platform=YOUTUBE&minFollowers=100000"
```

### Shortlist (JWT protected)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /shortlist | Create shortlist |
| GET | /shortlist | My shortlists |
| POST | /shortlist/:id/add | Add creator |
| DELETE | /shortlist/:id/remove/:creatorId | Remove creator |

```bash
TOKEN="your_jwt_token"

curl -X POST http://localhost:3000/shortlist \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"name":"My Shortlist"}'
```

## Key Decisions

1. **Prisma 7 + adapter-pg** — Prisma 7 requires explicit driver adapter when using prisma.config.ts
2. **Separate CreatorPlatform model** — One creator can have multiple platforms (YouTube + Instagram), each with own followerCount and engagementRate
3. **JWT stub auth** — Simple hardcoded login (test@test.com / 123456) issues real JWT; guard wired on all shortlist routes
4. **upsert on shortlist** — Mock user auto-created on first shortlist action so demo works without a full signup flow
5. **Composite index** on [primaryNiche, country] for fast filtering; index on [platformType, followerCount DESC] for sorting

## Run Tests
```bash
npm test
```
