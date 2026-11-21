import { Experience } from "@/types";

export const experience: Experience[] = [
  {
    id: "decacorpus",
    date: "Oct 2026 — Present",
    role: "Software Developer",
    company: "DecaCorpus",
    location: "Full-time",
    bullets: [
      "Website UI/UX: revamped the company website into a React + Tailwind CSS app with a design system, a project intake wizard and a FastAPI backend; responsive from desktop to mobile.",
      "Timebox: built a real-time two-player escape-room app (React, Fastify, TypeScript) with host and player screens, live SSE updates and WebRTC voice.",
      "Task Tracker: built an end-to-end task management web app (React, Express, PostgreSQL, Supabase Auth) with MFA, role-based access, notifications and reporting."
    ],
    links: [
      { name: "decacorpus.com", url: "https://www.decacorpus.com/" },
      { name: "Timebox (live)", url: "https://timebox-silk.vercel.app/" }
    ]
  },
  {
    id: "myonsite",
    date: "Jan 2026 — Jun 2026",
    role: "AI/ML Intern",
    company: "MyOnsiteHealthcare",
    location: "Onsite",
    bullets: [
      "AI & APIs: implemented AI agent orchestration, REST APIs and third-party integrations for an enterprise platform.",
      "DevOps: built GitLab CI/CD pipelines with self-hosted runners and SSH deploys; secured services with Keycloak and Vault.",
      "Programmatic SEO: automated large-scale SEO pages, fixing content quality, pagination and ranking issues."
    ],
    links: [{ name: "Staging site", url: "https://staging2.myonsitehealthcare.com/" }]
  },
  {
    id: "joflee",
    date: "Jul 2025 — Dec 2025",
    role: "AI/ML Intern",
    company: "Joflee",
    location: "Remote",
    bullets: [
      "Machine Learning: built preprocessing and feature-engineering pipelines and trained models (PyTorch, TensorFlow, Scikit-learn), including a CNN with 99.1% MNIST accuracy and a fine-tuned transformer classifier (F1 0.82)."
    ]
  }
];
