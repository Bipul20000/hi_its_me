from fastapi.testclient import TestClient
from app.backend.main import app
from app.backend.data import resume_data

client = TestClient(app)

def test_read_main():
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok"}

def test_execute_whoami():
    # Test valid command
    response = client.post("/api/execute", json={"command": "whoami"})
    assert response.status_code == 200
    data = response.json()
    assert data["type"] == "text"
    assert resume_data['name'] in data["output"]

def test_execute_contact_info():
    # Test command that retrieves contact info
    response = client.post("/api/execute", json={"command": "contact"})
    assert response.status_code == 200
    data = response.json()
    assert "Contact Info" in data["output"]
    # Check if email from portfolio_data is present
    if resume_data.get('email'):
        assert resume_data['email'] in data["output"]

def test_execute_invalid_command():
    # Test invalid command
    response = client.post("/api/execute", json={"command": "invalid_cmd_123"})
    assert response.status_code == 200
    data = response.json()
    assert data["type"] == "error"

def test_contact_submission_simulation():
    # Test contact form submission (simulated email)
    payload = {
        "name": "Test User",
        "email": "test@example.com",
        "message": "This is a test message."
    }
    response = client.post("/api/contact", json=payload)
    assert response.status_code == 200
    assert response.json()["status"] == "success"

def test_cors_headers():
    response = client.options(
        "/api/execute",
        headers={
            "Origin": "http://localhost:5173",
            "Access-Control-Request-Method": "POST",
        },
    )
    assert response.status_code == 200
    # With allow_credentials=True, FastAPI reflects the origin
    assert response.headers["access-control-allow-origin"] == "http://localhost:5173"
