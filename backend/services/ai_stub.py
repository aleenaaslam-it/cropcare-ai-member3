# TEMPORARY placeholder functions.
# Members 1 and 2 will replace these with real code.
# Keep the names and inputs/outputs the same, so the backend keeps working.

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
    """Returns the path of the Urdu audio file. Empty means no audio yet."""
    return ""