from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.schemas.contact import ContactCreate, ContactResponse
from app.services.contact_service import ContactService

router = APIRouter()


@router.get('/health')
async def health() -> dict:
    return {'status': 'ok'}


@router.get('/portfolio')
async def portfolio() -> dict:
    return {
        'name': 'Jaya Singh',
        'title': 'AI Backend Engineer',
        'summary': 'Building reliable AI systems and scalable backends.',
    }

 
@router.get('/projects')
async def projects() -> list[dict]:
    return [
        {
            'title': 'RFQ Intelligence Platform',
            'description': 'Automated quote analysis and recommendation workflows for procurement teams.',
            'architecture': 'LLM + RAG + workflow orchestration',
            'tech': ['FastAPI', 'OpenAI', 'Postgres'],
        }
    ]


@router.get('/skills')
async def skills() -> list[str]:
    return ['Python', 'FastAPI', 'SQLAlchemy', 'Docker', 'LangGraph', 'RAG']


@router.get('/experience')
async def experience() -> list[dict]:
    return [
        {
            'role': 'AI Developer Intern',
            'company': 'Applied AI Lab',
            'year': '2024',
            'bullets': ['Built retrieval-driven knowledge systems.', 'Created orchestration workflows.'],
            'tech': ['FastAPI', 'LangGraph', 'FAISS', 'OpenAI'],
        }
    ]


@router.get('/certifications')
async def certifications() -> list[dict]:
    return [
        {'title': 'Generative AI with LLMs', 'status': 'Verified', 'statusTone': 'success', 'description': 'Embeddings, prompting, and deployment workflows.'}
    ]


@router.get('/resume')
async def resume() -> dict:
    return {'url': '/Jaya-Singh-Resume.pdf'}


@router.post('/contact', response_model=ContactResponse, status_code=201)
async def contact(payload: ContactCreate, db: Session = Depends(get_db)) -> ContactResponse:
    service = ContactService(db)
    result = service.send_message(payload)
    return ContactResponse(**result)
