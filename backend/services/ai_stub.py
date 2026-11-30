# TEMPORARY placeholder functions.
# Members 1 and 2 will replace classify, estimate_severity and get_advice.
# text_to_urdu_audio is now real (gTTS). Keep the names the same.

import os
import uuid

from gtts import gTTS

AUDIO_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), "uploads", "audio")
os.makedirs(AUDIO_DIR, exist_ok=True)


def classify(image_path: str):
    """Returns (disease, confidence). Confidence is between 0 and 1."""
    return ("Yellow / Stripe Rust", 0.62)


def estimate_severity(image_path: str):
    """Returns (percent_affected, level)."""
    return (18.0, "Moderate")


def get_advice(crop: str, disease: str, level: str) -> str:
    """Returns advice text. Real advice comes from the verified knowledge base."""
    return "Demo advice: verified advice will appear here after the knowledge base is ready."


def text_to_urdu_audio(text: str) -> str:
    """Creates an Urdu MP3 with gTTS. Returns the file name, or empty string if it fails."""
    if not text or not text.strip():
        return ""
    filename = uuid.uuid4().hex + ".mp3"
    path = os.path.join(AUDIO_DIR, filename)
    try:
        gTTS(text=text, lang="ur").save(path)
    except Exception:
        return ""
    return filename