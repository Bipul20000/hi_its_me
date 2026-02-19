from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv

load_dotenv()
from pydantic import BaseModel
from app.backend.commands import process_command
from app.backend.data import resume_data

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

import smtplib
import ssl
from email.message import EmailMessage
import os
from pydantic import BaseModel, EmailStr

class CommandRequest(BaseModel):
    command: str

class ContactRequest(BaseModel):
    name: str
    email: EmailStr
    message: str

@app.post("/api/contact")
async def send_contact_email(request: ContactRequest):
    smtp_server = os.getenv("SMTP_SERVER", "smtp.gmail.com")
    smtp_port = int(os.getenv("SMTP_PORT", 587))
    smtp_username = os.getenv("SMTP_USERNAME")
    smtp_password = os.getenv("SMTP_PASSWORD")

    if not all([smtp_username, smtp_password]):
        print("SMTP credentials not found. Simulating email send.")
        return {"status": "success", "message": "Email simulation successful (credentials missing)"}

    msg = EmailMessage()
    msg.set_content(f"Name: {request.name}\nEmail: {request.email}\n\nMessage:\n{request.message}")
    msg["Subject"] = f"Portfolio Contact: {request.name}"
    msg["From"] = smtp_username
    msg["To"] = smtp_username 
    msg["Reply-To"] = request.email 

    try:
        context = ssl.create_default_context()
        with smtplib.SMTP(smtp_server, smtp_port) as server:
            server.starttls(context=context)
            server.login(smtp_username, smtp_password)
            server.send_message(msg)
        return {"status": "success", "message": "Message sent successfully!"}
    except Exception as e:
        print(f"Error sending email: {e}")
        raise HTTPException(status_code=500, detail="Failed to send email.")

@app.post("/api/execute")
async def execute_command(request: CommandRequest):
    return process_command(request.command)

@app.get("/api/portfolio")
async def get_portfolio_data():
    return resume_data

@app.get("/health")
async def health_check():
    return {"status": "ok"}
