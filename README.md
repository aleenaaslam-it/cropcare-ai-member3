# CropCare AI

An AI-powered crop health assistant for wheat and sugarcane farmers in Bhakkar, Pakistan. A farmer uploads a leaf photo, and the system predicts the disease, estimates the affected leaf area (severity), and provides advice.

> Final Year Project, BS Information Technology, Thal University Bhakkar (Department of Computer Science & IT). Academic prototype.

## Screenshots

### Home and Authentication

| Home | Login | Register |
|---|---|---|
| ![Home](docs/01-home.png) | ![Login](docs/02-login.png) | ![Register](docs/03-register.png) |

### Farmer Workflow

| Dashboard | Diagnosis | Result |
|---|---|---|
| ![Dashboard](docs/04-dashboard.png) | ![Diagnosis](docs/05-diagnosis.png) | ![Result](docs/06-result.png) |

| Advisory | History |
|---|---|
| ![Advisory](docs/07-advisory.png) | ![History](docs/08-history.png) |

### Backend and Mobile

| API Documentation | Mobile Home | Mobile Result |
|---|---|---|
| ![Swagger](docs/09-docs.png) | ![Mobile Home](docs/11-mobile-home.png) | ![Mobile Result](docs/12-mobile-result.png) |

| GitHub Repository |
|---|
| ![GitHub](docs/10-github.png) |

## Features

- Crop selection (Wheat or Sugarcane)
- Leaf photo upload from device, or camera capture
- Disease prediction with confidence score (demo stub until the model is ready)
- Severity estimation: affected leaf area and Mild / Moderate / Severe category
- Advisory page with treatment guidance and print / save as PDF
- Login with backend authentication (demo account)
- Responsive design for mobile, tablet and laptop

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | HTML5, CSS3, Vanilla JavaScript |
| Backend | Python, FastAPI, Uvicorn |
| Validation | Pydantic |
| Planned | TensorFlow / Keras (CNN), OpenCV, FAISS, MySQL, gTTS (Urdu voice) |

## Project Structure

```
CropCareAI/
├── backend/
│   ├── main.py              # FastAPI app and API routes
│   └── services/
│       └── ai_stub.py       # Placeholder AI functions (to be replaced)
├── docs/                    # Screenshots used in this README
├── frontend/
│   ├── index.html           # Home page
│   ├── login.html           # Login
│   ├── register.html        # Register
│   ├── dashboard.html       # User dashboard
│   ├── diagnosis.html       # Crop selection and photo upload
│   ├── result.html          # Diagnosis result
│   ├── advisory.html        # Advisory page
│   ├── history.html         # Diagnosis history
│   ├── admin.html           # Admin panel
│   ├── css/                 # Stylesheets
│   ├── js/                  # Page scripts
│   └── assets/              # Images and logo
├── .gitignore
└── README.md
```

## API Endpoints

Base URL: `http://127.0.0.1:8000`

| Method | Endpoint | Description | Status |
|---|---|---|---|
| GET | `/api/health` | Checks that the server is running | Working |
| POST | `/api/auth/login` | Login (demo account) | Working |
| POST | `/api/diagnose` | Receives crop and image, returns diagnosis | Working (stub results) |

Interactive documentation is available at `http://127.0.0.1:8000/docs` when the server is running.

## Setup and Run

### Prerequisites

- Python 3.11 or newer
- Git
- VS Code with the Live Server extension

### 1. Clone the repository

```bash
git clone https://github.com/aleenaaslam-it/cropcare-ai-member3.git
cd cropcare-ai-member3
```

### 2. Create and activate a virtual environment

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
```

### 3. Install the packages

```powershell
pip install fastapi uvicorn "pydantic[email]" email-validator python-multipart gtts
```

### 4. Start the backend

```powershell
cd backend
uvicorn main:app --reload
```

### 5. Open the frontend

In VS Code, right-click `frontend/index.html` and choose **Open with Live Server**.

## Demo Account

For testing only:

- Email: `test@cropcare.com`
- Password: `Test1234`

## Current Status
## Current Status

**Completed**
- Frontend pages and responsive design
- Backend health check, login and diagnosis endpoints
- Frontend and backend connection for login, diagnosis, result and advisory
- Urdu text-to-speech advisory (gTTS)

**In progress / Planned**
- Trained CNN disease classification model (Jawaria)
- OpenCV based severity estimation and RAG advisory (Manahil)
- MySQL database for users and reports
- Real login, history and admin data

> Note: Disease, severity and advice results are currently demo (stub) values until the AI modules are integrated.

**In progress / Planned**
- Trained CNN disease classification model
- OpenCV based severity estimation
- Knowledge base and RAG advisory
- MySQL database for users and reports
- Urdu text-to-speech advisory

## Team

| Member | Role |
|---|---|
| Aleena Aslam | Team Leader, Frontend, Backend API and Integration, + UI + Urdu Voice |
| Jawaria | Dataset + Disease Classifier |
| Manahil | AI: Severity + RAG Advisory |

**Supervisor:** Tariq Mahmood Danish

## Disclaimer

CropCare AI is an academic prototype. Its predictions are decision-support only and do not replace advice from a local agricultural or plant-pathology expert.

## License

This project is for academic purposes.
