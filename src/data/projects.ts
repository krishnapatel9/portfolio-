import { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "verilab",
    title: "Verilab — Lab-Report Intake & Review System",
    status: "Shipped",
    github: "https://github.com/krishnapatel9/VeriLab",
    live: "",
    description: "Multi-tenant system with 3-role RBAC (uploader, reviewer, doctor), tenant-scoped queries and a swappable OCR layer (strategy pattern). A tamper-evident SHA-256 hash-chained audit log is written in the same DB transaction as each change, with append-only correction history. Covered by 47 pytest tests and 7 Playwright E2E specs (incl. visual regression) on GitHub Actions; deployed with Docker and a Render Blueprint.",
    tags: ["FastAPI", "React", "TypeScript", "Vite", "Tailwind CSS", "PostgreSQL", "Pytest", "Playwright"]
  },
  {
    id: "leadforge",
    title: "LeadForge — AI Lead Generation Platform",
    status: "Shipped",
    github: "https://github.com/krishnapatel9/LeadForge",
    live: "https://lead-forge-azure.vercel.app/",
    description: "Staged pipeline (ingest → dedupe → research → score → outreach) modelled as a lead state machine on a 12-table schema, with a dead-letter table. A central LLM client with versioned prompts, JSON-schema output, retries and anti-hallucination rules generates research briefs and cold emails, feeding an explainable, deterministic 5-factor lead-scoring engine.",
    tags: ["Python", "FastAPI", "async SQLAlchemy", "PostgreSQL", "Next.js", "Gemini 2.5 Flash", "Docker"]
  },
  {
    id: "docshield",
    title: "DocShield — Compliance Document Tracker",
    status: "Shipped",
    github: "https://github.com/krishnapatel9/compliancedocumenttracker",
    live: "https://compliancedocumenttracker-frontend-pi.vercel.app/",
    description: "Document dashboard with CRUD, PDF uploads, JWT auth and Swagger docs. SQL dashboard analytics on PostgreSQL track document status and flag expiring and expired records; shipped as a Dockerized Nginx production build.",
    tags: ["React", "Node.js", "Express", "Prisma", "PostgreSQL", "SQL", "Docker"]
  },
  {
    id: "video-captioning",
    title: "Multimodal Video Captioning Tool",
    status: "Shipped",
    github: "https://github.com/krishnapatel9/multimodalvideocaptions",
    live: "",
    description: "Multi-stage pipeline (audio → speech-to-text → diarization → vision → LLM restyling → SRT) with retry/backoff. Combines speech recognition, speaker diarization, image captioning and object detection into styled SRT subtitles, with quality metrics (audio SNR, blur, readability).",
    tags: ["Python", "Whisper", "pyannote", "BLIP", "YOLOv8", "Hugging Face", "Gradio"]
  },
  {
    id: "riderescue",
    title: "Ride Rescue — Motor Mechanic Web App",
    status: "Final-Year Project",
    github: "",
    live: "https://ride-rescue-updated.vercel.app/",
    description: "Roadside-assistance web app connecting users with motor mechanics. Built the backend features: Supabase authentication, database and real-time location tracking for roadside requests.",
    tags: ["React", "Vite", "Supabase"]
  },
  {
    id: "chrome-extension",
    title: "AI Summary Chrome Extension",
    status: "Shipped",
    github: "https://github.com/krishnapatel9/AISummaryExtension",
    live: "",
    description: "Summarises any article in three modes (brief, detailed, bullets) with mode-specific prompts, on-demand content-script injection and secure API-key storage.",
    tags: ["JavaScript", "Manifest V3", "Gemini API"]
  },
  {
    id: "churn",
    title: "Customer Churn Prediction",
    status: "Data Science",
    github: "",
    live: "",
    description: "Compared Logistic Regression and Random Forest for telecom churn using a confusion matrix and classification report, plotted feature importance, and deployed the model as an interactive Streamlit app.",
    tags: ["Python", "Pandas", "Scikit-learn", "Streamlit"]
  },
  {
    id: "segmentation",
    title: "Customer Segmentation",
    status: "Data Science",
    github: "https://github.com/krishnapatel9/MLinternship/tree/main/week18",
    live: "",
    notebook: "https://github.com/krishnapatel9/MLinternship/blob/main/week18/week18.ipynb",
    description: "Grouped customers with K-Means, choosing the number of segments using the elbow method and silhouette scores, and visualised the segments with PCA.",
    tags: ["Python", "Scikit-learn", "K-Means", "PCA"]
  },
  {
    id: "forecasting",
    title: "Time-Series Forecasting",
    status: "Data Science",
    github: "https://github.com/krishnapatel9/MLinternship/tree/main/week19",
    live: "",
    notebook: "https://github.com/krishnapatel9/MLinternship/blob/main/week19/week19.ipynb",
    description: "Forecast airline passenger demand and compared models: Prophet cut error to MAE 30.8 vs 36.1 for ARIMA.",
    tags: ["Python", "ARIMA", "Prophet"]
  }
];
