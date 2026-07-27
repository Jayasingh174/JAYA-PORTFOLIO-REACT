# Full-Stack AI Engineer Portfolio

A production-ready full-stack portfolio project for an AI engineer, combining a React + TypeScript frontend with a FastAPI backend.

## Overview
This project preserves the existing premium dark UI while adding a production-quality backend API for portfolio content and contact submissions.

## Features
- Modern React portfolio frontend
- FastAPI backend with clean architecture
- Async API routes with Pydantic validation
- SQLite-backed contact persistence
- Docker and Docker Compose support
- GitHub Actions for frontend, backend, and Docker validation

## Screenshots
Add screenshots of the portfolio UI and API docs here.

## Tech Stack
### Frontend
- React 19
- TypeScript
- Vite
- Tailwind CSS
- Framer Motion

### Backend
- Python 3.12
- FastAPI
- Uvicorn
- Pydantic v2
- SQLAlchemy 2
- Alembic
- SQLite / PostgreSQL ready
- pytest

## Architecture Diagram
```text
React Frontend -> FastAPI Backend -> SQLite/PostgreSQL
```

## Folder Structure
```text
project/
  frontend/
  backend/
  docker-compose.yml
  .github/
```

## Installation
### Frontend
```bash
npm install
npm run dev
```

### Backend
```bash
cd backend
py -m venv .venv
.venv\\Scripts\\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

### Docker
```bash
docker compose up --build
```

## Environment Variables
Copy the example files and update values.

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

## API Documentation
Once the backend is running, visit:
- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

## GitHub Actions
CI workflows are available under .github/workflows for frontend, backend, and Docker validation.

## Deployment Guide
- Frontend: Vercel
- Backend: Render or Railway

## Future Improvements
- Add authentication and admin panel
- Add real email delivery
- Add Alembic migrations
- Add PostgreSQL production config

## License
MIT

## Author
Jaya Singh
"# JAYA-PORTFOLIO-REACT" 
