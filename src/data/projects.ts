import { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "verilab",
    title: "Verilab — Lab-Report Intake & Review System",
    status: "Shipped",
    github: "https://github.com/krishnapatel9/VeriLab",
    live: "https://verilab.krishna-patel092004.workers.dev",
    description: "Lab-report review system: OCR extracts the values, a reviewer corrects them, and the doctor sees each result with its verification status. The original reading is never overwritten. Three user roles, tenant-scoped data and a SHA-256 hash-chained audit log saved in the same transaction as each change. Covered by 71 pytest tests. Prototype using synthetic data only.",
    tags: ["Python", "FastAPI", "SQLAlchemy", "PostgreSQL", "React", "TypeScript", "RapidOCR", "Pytest"]
  },
  {
    id: "leadforge",
    title: "LeadForge — AI Lead Research & Outreach",
    status: "Shipped",
    github: "https://github.com/krishnapatel9/LeadForge",
    live: "https://leadforge-dashboard.krishna-patel092004.workers.dev",
    description: "Multi-step AI workflow that takes in a sales lead, researches it, scores it, drafts an email and waits for a person to approve it. A state machine blocks out-of-order steps and prevents double sends. One Gemini client handles versioned prompts, JSON output, retries and model fallback, and the workflow stops when there is too little data. Includes role-based access, rate limits and 19 automated tests.",
    tags: ["TypeScript", "Cloudflare Workers", "Hono", "D1 (SQLite)", "Next.js", "Gemini", "Vitest"]
  },
  {
    id: "docshield",
    title: "DocShield — Compliance Document Tracker",
    status: "Shipped",
    github: "https://github.com/krishnapatel9/compliancedocumenttracker",
    live: "",
    description: "Compliance document tracker with PDF uploads, search, expiry status and email reminders as documents approach expiry (30, 15 and 7 days, then on expiry). Deleted documents can be restored, and a database trigger blocks changes to the audit log. GitHub Actions runs migrations, tests and the frontend build.",
    tags: ["React", "Node.js", "Express", "Prisma", "PostgreSQL", "Swagger", "GitHub Actions"]
  },
  {
    id: "video-captioning",
    title: "Multimodal Video Captioning Tool",
    status: "Shipped",
    github: "https://github.com/krishnapatel9/multimodalvideocaptions",
    live: "",
    description: "Pipeline that transcribes a video, describes its frames and detects objects, then uses an LLM to rewrite the captions in one of five styles and export SRT subtitles. Reports audio quality, blur and readability.",
    tags: ["Python", "Whisper", "BLIP", "YOLOv8", "Hugging Face", "Gradio"]
  },
  {
    id: "riderescue",
    title: "Ride Rescue — Motor Mechanic Web App",
    status: "Final-Year Project",
    github: "https://github.com/krishnapatel9/RideRescue",
    live: "https://ride-rescue-updated.vercel.app/",
    description: "Roadside-assistance web app that connects drivers with nearby mechanics. Includes Supabase sign-in and database, location detection, vehicle records and a fuel tracker.",
    tags: ["Next.js", "TypeScript", "Supabase"]
  },
  {
    id: "chrome-extension",
    title: "AI Summary Chrome Extension",
    status: "Shipped",
    github: "https://github.com/krishnapatel9/AISummaryExtension",
    live: "",
    description: "Summarises any article in three modes: brief, detailed or bullet points. Each mode has its own prompt, and the user supplies their own Gemini API key.",
    tags: ["JavaScript", "Manifest V3", "Gemini API"]
  },
  {
    id: "churn",
    title: "Customer Churn Prediction",
    status: "Data Science",
    github: "https://github.com/krishnapatel9/CustomerChurnPrediction",
    live: "",
    description: "Compared Logistic Regression and Random Forest for predicting customer churn, using a confusion matrix, classification report and feature importance.",
    tags: ["Python", "Pandas", "Scikit-learn"]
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
