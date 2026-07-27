from sqlalchemy.orm import Session

from app.repositories.contact_repository import ContactRepository
from app.schemas.contact import ContactCreate


class ContactService:
    def __init__(self, session: Session):
        self.repository = ContactRepository(session)

    def send_message(self, payload: ContactCreate) -> dict:
        message = self.repository.create(payload.name, str(payload.email), payload.message)
        return {
            'id': message.id,
            'name': message.name,
            'email': message.email,
            'message': message.message,
        }
