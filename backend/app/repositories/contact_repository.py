from sqlalchemy.orm import Session

from app.models.contact import ContactMessage


class ContactRepository:
    def __init__(self, session: Session):
        self.session = session

    def create(self, name: str, email: str, message: str) -> ContactMessage:
        contact_message = ContactMessage(name=name, email=email, message=message)
        self.session.add(contact_message)
        self.session.commit()
        self.session.refresh(contact_message)
        return contact_message
