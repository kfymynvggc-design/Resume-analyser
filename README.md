# CV Analyzer

A starter monorepo for a CV Analyzer website using Next.js frontend and FastAPI backend.

## Stack

- Frontend: Next.js
- UI: Tailwind CSS + shadcn/ui placeholders
- AI Backend: FastAPI
- NLP / Resume parsing: Python, PyMuPDF, python-docx
- LLM: OpenAI API
- Database: PostgreSQL (Prisma schema included)
- ORM: Prisma (schema defined for PostgreSQL)
- Storage: S3 / Cloudflare R2 compatible placeholders
- Deployment: Vercel + Railway

## Quickstart

1. Frontend
   - `cd frontend`
   - `npm install`
   - `npm run dev`

2. Backend
   - `cd backend`
   - `python -m venv .venv`
   - `source .venv/Scripts/activate` (Windows) or `source .venv/bin/activate`
   - `pip install -r requirements.txt`
   - `uvicorn app.main:app --reload --host 0.0.0.0 --port 8000`

3. Configure `.env` based on `.env.example`

## Notes

- The frontend sends analysis requests to `http://localhost:8000/analyze`.
- The backend includes resume text extraction helpers for PDF and DOCX.
- A Prisma schema is included for PostgreSQL data modeling.
