# BPL Cricket Stats API 🏏

**Bangladesh Premier League statistics API — 2012 to 2026.**
Numeric match data, player career stats, AI predictions, Bcash/Nagad payments.
Free & paid tiers. Deploy to Render.com free tier in 2 minutes.

---

## What this does

A public REST API serving BPL cricket statistics. Anyone can call free endpoints. Paid subscribers (via Bcash/Nagad) get AI match predictions and premium insights.

Used as the **data backend** for BijoyFantasyCricketBD and any other app that needs BPL stats.

---

## Quick start

```bash
git clone https://github.com/YOUR_USERNAME/bpl-cricket-api
cd bpl-cricket-api
python -m venv venv && source venv/bin/activate
pip install -r requirements.txt
python -m database.migrate
uvicorn api.main:app --reload
```

Open: **http://localhost:8000/docs**

---

## Structure

```
bpl-cricket-api/
├── api/
│   ├── main.py              # FastAPI app entry point
│   ├── auth.py              # bcrypt + JWT + API key auth
│   ├── database.py          # SQLite helpers
│   ├── dependencies.py      # Role guards: free/paid/admin/superadmin
│   ├── payment.py           # Bcash + Nagad integration
│   ├── admin_dashboard.py   # Admin routes
│   └── endpoints/
│       ├── teams.py         # GET /bpl/teams
│       ├── players.py       # GET /bpl/players
│       ├── matches.py       # GET /bpl/matches
│       └── premium.py       # Paid-only AI endpoints
├── database/
│   ├── bpl_schema.sql       # 11-table schema
│   ├── migrate.py           # Init + seed
│   └── seed_data/
│       └── bpl_2012_2026.json
├── scraper/
│   ├── scrape_bpl_season.py # Match results scraper
│   ├── scrape_players.py    # Player stats scraper
│   ├── scrape_teams.py      # Team data
│   └── utils.py
├── ai/
│   ├── predictions.py       # Win probability engine
│   └── train_model.py       # sklearn RF trainer
├── tests/
├── render.yaml              # Free tier deploy config
├── requirements.txt
└── .env.example
```

---

## API endpoints

### Free
```
GET /bpl/teams
GET /bpl/teams/{id}
GET /bpl/players
GET /bpl/players/{id}
GET /bpl/matches
GET /bpl/matches/seasons
GET /bpl/matches/season/{year}/top-scorers
GET /bpl/matches/season/{year}/top-wicket-takers
GET /bpl/matches/{id}
GET /health
```

### Auth
```
POST /auth/register
POST /auth/token
```

### Payments (Bcash / Nagad)
```
POST /payment/subscribe      # initiate payment
POST /payment/confirm        # webhook → issues API key
GET  /payment/my-subscription
```

### Premium (paid API key required)
```
GET /bpl/premium/predictions/{match_id}
GET /bpl/premium/insights/{match_id}
GET /bpl/premium/player-compare
GET /bpl/premium/top-performers
```

### Admin
```
GET  /admin/stats
GET  /admin/users
POST /admin/users/{id}/revoke-key
GET  /admin/subscriptions
GET  /admin/audit-log
```

---

## Deploy to Render (free)

```bash
git init && git add . && git commit -m "BPL API v1.0"
gh repo create bpl-cricket-api --public --push
# → Connect on render.com → New Web Service → deploy
```

`render.yaml` handles everything automatically.

---

## Scrape real data

```bash
python -m scraper.scrape_bpl_season --all
python -m scraper.scrape_players
```

---

## Run tests

```bash
pytest tests/ -v
```

---

## Pricing

| Tier | Cost | Access |
|---|---|---|
| Free | ৳0 | Teams, players, match stats |
| Premium | ৳500/month | AI predictions, deep insights |

Payment via **Bcash** or **Nagad** (Bangladesh MFS).

---

## Related

→ **BijoyFantasyCricketBD** — fantasy cricket platform built on top of this API
→ github.com/YOUR_USERNAME/bijoy-fantasy-cricket

---

*MIT License · Numeric stats only · AI governance compliant*
