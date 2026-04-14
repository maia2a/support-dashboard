from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr
from typing import List
from datetime import datetime
import uuid

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",  # Vite dev server
        "http://localhost:3000",  # caso use outra porta
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

tickets: List[dict] = []

class TicketCreate(BaseModel):
    title: str
    description: str
    email: str

@app.get("/tickets")
def get_tickets():
    return tickets

@app.post("/tickets", status_code=201)
def create_ticket(ticket: TicketCreate):
    new_ticket = {
        "id": str(uuid.uuid4()),
        "title": ticket.title,
        "description": ticket.description,
        "email": ticket.email,
        "created_at": datetime.now().isoformat(),
        "status": "Aberto",
    }
    tickets.append(new_ticket)
    return new_ticket