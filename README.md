# PharmaSight 🧬

> AI-Powered Clinical Trial Intelligence Platform

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)
![FastAPI](https://img.shields.io/badge/FastAPI-0.100+-009688?logo=fastapi)
![Python](https://img.shields.io/badge/Python-3.11+-3776AB?logo=python)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.0-06B6D4?logo=tailwindcss)

PharmaSight helps pharmaceutical companies **monitor clinical trials**, **assess competitive threats**, and **gain actionable insights** through advanced machine learning and LLM-powered analysis.

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 📊 **Real-Time Monitoring** | Track 200+ clinical trials with auto-updating notifications |
| 🤖 **AI Risk Scoring** | 12-parameter ML model for threat assessment (22-95 scale) |
| 💡 **LLM Insights** | AI-generated strategic recommendations via Groq/Ollama |
| 🎯 **Risk Levels** | Low (22-39), Medium (40-75), High (76-95) |
| 🌓 **Dark Mode** | Full dark/light theme support |
| 📱 **Responsive** | Mobile-first design |

---

## 🛠 Tech Stack

### Backend
- **Framework:** FastAPI
- **Database:** SQLite
- **ML:** Custom threat scoring model
- **LLM:** Groq API / Ollama (local fallback)

### Frontend
- **Framework:** React 18 + Vite
- **Styling:** TailwindCSS
- **Animation:** Framer Motion
- **Icons:** Lucide React

---

## 📁 Project Structure

```
pharmasight/
├── backend/
│   ├── ai/              # LLM integration (Groq, Ollama)
│   ├── api/routes/      # FastAPI endpoints
│   ├── data/            # Precached trials & insights
│   ├── database/        # SQLAlchemy models
│   └── ml/              # Feature engineering & prediction
├── frontend/
│   ├── src/
│   │   ├── components/  # Reusable UI components
│   │   ├── pages/       # Route pages
│   │   ├── hooks/       # Custom React hooks
│   │   └── utils/       # Helper functions
│   └── public/          # Static assets
└── trial_threat.db      # SQLite database
```

---

## 🚀 Quick Start

### Prerequisites
- Python 3.11+
- Node.js 18+
- npm or yarn

### Backend Setup

```bash
cd backend
pip install -r requirement.txt
python -m uvicorn backend.main:app --reload
```

Server runs at `http://localhost:8000`

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

App runs at `http://localhost:5173`

---

## 🔑 Environment Variables

Create `.env` in root:

```env
GROQ_API_KEY=your_groq_api_key
DATABASE_URL=sqlite:///./trial_threat.db
```

---

## 📊 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/trials/` | List all trials |
| GET | `/trials/{id}` | Get trial by ID |
| GET | `/insights/{id}` | Generate AI insights |
| POST | `/predict/` | Get threat prediction |

---

## 👥 Team

| Name | Role |
|------|------|
| **Shreya Gupta** | Team Lead + ML Engineer |
| **Yatharth Dahiya** | AI Integration + UI/UX |
| **Riya Kharbanda** | DevOps + UI/UX |
| **Tanish** | Full Stack Developer |

---

## 📈 Key Metrics

- **Trials Monitored:** 200+
- **Risk Detection Accuracy:** 87%
- **Parameters Analyzed:** 14+
- **Countries Covered:** 30+

---

## 📄 License

© 2026 PharmaSight. All rights reserved.

---

## 📞 Contact

- **Email:** infoquantaraa@gmail.com
- **Phone:** +91 829 599 3664
