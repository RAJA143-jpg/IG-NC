# Career GPS MVP

Career GPS is an AI-powered career guidance platform for Indian students and professionals. It collects a user profile and generates personalized career matches, opportunities, exam suggestions, roadmap actions, growth estimates, reality checks, backup options, and side-income ideas.

## Architecture

- **Frontend (Next.js + Tailwind):** Profile form + dashboard visualizations.
- **Backend (Express):** Profile analysis, scoring-based career matching, roadmap generation, and optional OpenAI summary.
- **Database (MongoDB):** Stores user profiles and career catalog.
- **AI Layer (OpenAI API):** Refines summary text while core matching logic remains deterministic.

## Project Structure

```text
.
├── backend
│   ├── src
│   │   ├── config/db.js
│   │   ├── controllers/careerController.js
│   │   ├── data/careerSeeds.js
│   │   ├── models/CareerPath.js
│   │   ├── models/UserProfile.js
│   │   ├── routes/careerRoutes.js
│   │   ├── services/
│   │   │   ├── matchingEngine.js
│   │   │   ├── openaiService.js
│   │   │   ├── profileAnalyzer.js
│   │   │   └── roadmapGenerator.js
│   │   └── server.js
│   └── .env.example
└── frontend
    ├── app
    │   ├── components/ProfileForm.jsx
    │   ├── components/ResultsDashboard.jsx
    │   ├── globals.css
    │   ├── layout.js
    │   └── page.js
    ├── lib/api.js
    └── .env.example
```

## Output JSON Contract

```json
{
  "career_matches": [
    {
      "title": "",
      "match_score": 0,
      "why": "",
      "required_skills": [],
      "growth": { "1_year": "", "3_year": "", "5_year": "" },
      "competition": "",
      "difficulty": ""
    }
  ],
  "roadmap": [{ "step": 1, "action": "", "timeline": "" }],
  "backup_options": [],
  "side_opportunities": [],
  "summary": ""
}
```

## API Endpoints

- `GET /health`
- `GET /api/careers`
- `POST /api/careers/seed`
- `POST /api/analyze`

---

## How to Run (Step-by-Step)

### 1) Prerequisites

Install these first:

- Node.js 18+ (Node 20 recommended)
- npm 9+
- MongoDB Community Server (local) **or** MongoDB Atlas connection string

### 2) Clone and enter the project

```bash
git clone <your-repo-url>
cd IG-NC
```

### 3) Configure backend env

```bash
cd backend
cp .env.example .env
```

Edit `backend/.env` as needed:

```env
PORT=4000
MONGODB_URI=mongodb://localhost:27017/career-gps
OPENAI_API_KEY=your_openai_key
```

- `OPENAI_API_KEY` is optional; app works without it (summary falls back to deterministic explanation).

### 4) Install backend deps and start backend

```bash
npm install
npm run dev
```

Backend should start at `http://localhost:4000`.

Health check (new terminal):

```bash
curl http://localhost:4000/health
```

Expected response:

```json
{"status":"ok","service":"career-gps-backend"}
```

### 5) Seed career data (recommended once)

In a new terminal:

```bash
curl -X POST http://localhost:4000/api/careers/seed
```

Then verify:

```bash
curl http://localhost:4000/api/careers
```

### 6) Configure frontend env

```bash
cd ../frontend
cp .env.example .env.local
```

Default value is:

```env
NEXT_PUBLIC_API_BASE=http://localhost:4000/api
```

### 7) Install frontend deps and start frontend

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

---

## Quick Start (2 terminals)

### Terminal A (backend)

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

### Terminal B (frontend)

```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev
```

Then open `http://localhost:3000`.

---

## Troubleshooting

- **Mongo connection error**
  - Ensure MongoDB is running locally, or replace `MONGODB_URI` with a valid Atlas URI.
- **CORS/API errors in frontend**
  - Confirm backend is running on `:4000` and `NEXT_PUBLIC_API_BASE` matches it.
- **No AI summary quality / fallback summary appears**
  - Add a valid `OPENAI_API_KEY` and restart backend.
- **Port already in use**
  - Change `PORT` in `backend/.env` and update `NEXT_PUBLIC_API_BASE` in `frontend/.env.local`.

---

## Example `/api/analyze` Request

```json
{
  "fullName": "Aarav Sharma",
  "age": 22,
  "currentQualification": "Graduate",
  "stream": "Science",
  "skills": ["Python", "SQL", "Excel"],
  "interests": ["data", "analytics"],
  "experienceYears": 1,
  "experienceDescription": "Internship in business reporting",
  "preferredWorkType": "Job",
  "riskAppetite": "Medium",
  "financialCondition": "Needs immediate income",
  "location": "Pune"
}
```

## Advanced Feature Hooks Included

- AI summary assistant integration (`openaiService.js`)
- Skill-gap and explanation-ready scoring signals (`profileAnalyzer.js`, `matchingEngine.js`)
- Extension points for chat assistant, resume analyzer, and progress tracking
