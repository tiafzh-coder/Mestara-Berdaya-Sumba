# MAMS — Simple Roadmap
### Mestara Admission Management System · Hackathon Build · July 2026

---

## What are we building?

A web app that helps Mestara Berdaya Sumba run their annual scholarship selection process — faster, fairer, and without spreadsheets. Right now, picking scholarship recipients takes over a month of manual work. This app aims to cut that down to **7 days**.

---

## Who uses it?

| Person | What they do in the app |
|---|---|
| **Students (candidates)** | Fill out a simple form with 2 short essays and upload their report card. No account needed. |
| **Field Officers (2 people)** | Review AI-generated essay summaries, score interview recordings, and check each round before it advances. |
| **Teachers (~4 people)** | Click a special link sent to them (no password!) and answer 4 questions about each student from their school. |
| **Program Manager (PM)** | Has full control — reviews everything, resolves disagreements, and gives the final green light at each stage. |

---

## The 3 Rounds — How It Works

### Round 1 · Essay Review (worth 20% of total score)
- Student submits 2 essays + report card
- AI (Claude) reads each essay and suggests a score (1–3) with a reason
- Field officer reviews and can change the AI's score
- PM gives final approval before anyone moves forward

### Round 2 · Interview (worth 50% of total score)
- Field officer uploads the interview recording
- AI (Whisper) transcribes it automatically
- Both field officers score the interview independently (5 questions × 3 pts)
- If their scores differ by more than 1 point on any question, the system flags it for PM review
- **Hard rule:** if a student scores below 9/15, they are automatically ineligible — no exceptions
- PM gives final approval before moving to Round 3

### Round 3 · Teacher Review (worth 30% of total score)
- PM sends a magic link to each school's teacher
- Teacher scores 4 questions about attendance, attitude, effort, and overall recommendation
- If a teacher flags a serious conduct issue (violence, bullying, chronic truancy), the student is flagged — but only the PM can confirm disqualification
- PM confirms final candidate list and assigns each student a **Need Tier** (1–4)

### Final Ranking
Students are ranked by **Need Tier first** (most vulnerable students get priority), then by weighted score within each tier. The PM exports the final list as a CSV for the operations team.

---

## Pages We'll Build

1. **`/apply`** — Public student submission form (mobile-friendly, no login)
2. **`/officer`** — Field officer dashboard: candidate list, essay review, interview scoring
3. **`/pm`** — Program Manager dashboard: round approvals, conflict resolution, final list, CSV export
4. **`/teacher/[token]`** — Teacher review form (accessed via magic link, in Bahasa Indonesia)

---

## Build Order (5 Days)

| Day | What we build |
|---|---|
| Day 1 | Project setup + student submission form |
| Day 2 | Officer dashboard — candidate list + AI essay review |
| Day 3 | Interview upload + AI transcription + dual-officer scoring |
| Day 4 | Teacher review form (magic link) + Round 3 scoring |
| Day 5 | PM sign-off UI + need tier assignment + CSV export + polish |

---

## Tech We'll Use

- **React + Vite** — the website framework
- **Tailwind CSS** — for clean, professional styling
- **Supabase** — stores all data, handles logins, stores audio files
- **Claude API** — AI essay analysis
- **AssemblyAI or Whisper** — audio transcription
- **Vercel** — to deploy the finished app online (free)
