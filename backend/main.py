from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr

# Create the API application
app = FastAPI(
    title="CropCare AI API",
    version="0.1.0",
    description="Backend for the CropCare AI crop disease detection system."
)

# Allow the frontend (Live Server, browser pages) to call this API.
# "*" is fine for development. We will restrict it before final deployment.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


# ---------- Data models (what the request and response look like) ----------

class LoginRequest(BaseModel):
    email: EmailStr
    password: str


class LoginResponse(BaseModel):
    success: bool
    message: str
    user_name: str | None = None


# ---------- Demo user (temporary, replaced by MySQL later) ----------

DEMO_USER = {
    "email": "test@cropcare.com",
    "password": "Test1234",
    "name": "Demo Farmer"
}


# ---------- Routes ----------

@app.get("/api/health")
def health_check():
    """Simple check to confirm the backend is running."""
    return {
        "status": "ok",
        "message": "CropCare AI backend is running"
    }


@app.post("/api/auth/login", response_model=LoginResponse)
def login(data: LoginRequest):
    """Check email and password. Demo account only for now."""
    if data.email != DEMO_USER["email"] or data.password != DEMO_USER["password"]:
        raise HTTPException(status_code=401, detail="Email ya password galat hai.")

    return LoginResponse(
        success=True,
        message="Login successful (demo account).",
        user_name=DEMO_USER["name"]
    )