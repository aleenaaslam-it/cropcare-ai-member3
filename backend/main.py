import os
import shutil
import uuid

from fastapi import FastAPI, HTTPException, File, Form, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from pydantic import BaseModel, EmailStr

from services.ai_stub import classify, estimate_severity, get_advice, text_to_urdu_audio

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

UPLOAD_DIR = os.path.join(os.path.dirname(__file__), "uploads")
AUDIO_DIR = os.path.join(UPLOAD_DIR, "audio")
os.makedirs(UPLOAD_DIR, exist_ok=True)

ALLOWED_CROPS = {"wheat", "sugarcane"}
ALLOWED_TYPES = {"image/jpeg", "image/png"}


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


@app.post("/api/diagnose")
async def diagnose(crop: str = Form(...), image: UploadFile = File(...)):
    """Receive a leaf photo, run the (stub) AI and return the diagnosis with Urdu audio."""
    crop = crop.lower()
    if crop not in ALLOWED_CROPS:
        raise HTTPException(status_code=400, detail="Crop sirf wheat ya sugarcane ho sakti hai.")

    if image.content_type not in ALLOWED_TYPES:
        raise HTTPException(status_code=400, detail="Sirf JPG ya PNG file allowed hai.")

    # Save the uploaded file with a unique name
    ext = ".jpg" if image.content_type == "image/jpeg" else ".png"
    path = os.path.join(UPLOAD_DIR, uuid.uuid4().hex + ext)
    with open(path, "wb") as f:
        shutil.copyfileobj(image.file, f)

    # Call the team's functions (currently stubs)
    disease, confidence = classify(path)
    percent, level = estimate_severity(path)
    advice = get_advice(crop, disease, level)
    audio = text_to_urdu_audio(advice)

    return {
        "is_demo": True,
        "crop": crop,
        "disease": disease,
        "confidence": round(confidence * 100, 1),
        "affected_area": percent,
        "severity": level,
        "low_confidence": confidence < 0.70,
        "advice": advice,
        "audio_file": f"/api/audio/{audio}" if audio else "",
    }


@app.get("/api/audio/{filename}")
def get_audio(filename: str):
    """Send the Urdu MP3 file created by diagnose."""
    safe_name = os.path.basename(filename)
    path = os.path.join(AUDIO_DIR, safe_name)
    if not os.path.isfile(path):
        raise HTTPException(status_code=404, detail="Audio file nahi mili.")
    return FileResponse(path, media_type="audio/mpeg")