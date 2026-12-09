export const EMAIL = "aayanpeerzade@gmail.com";
export const GITHUB = "https://github.com/ayan237";
export const LINKEDIN = "https://www.linkedin.com/in/ayanpeerzade/";
export const RESUME = "/resume.pdf";

export type Project = {
  name: string;
  tagline: string;
  tag: string;
  points: string[];
  stack: string[];
  href?: string;
  accent: string; // rgba spotlight colour
};

export const projects: Project[] = [
  {
    name: "FinRAG",
    tagline: "Cited answers over SEBI regulations",
    tag: "RAG · LLM · 2026",
    points: [
      "36 PDFs, ~3,400 pages, 6,300+ structure-aware chunks.",
      "Dense + BM25 fused with RRF, cross-encoder rerank, calibrated abstention.",
      "FastAPI, streamed answers over SSE, PII masking, rate limits, Docker Compose.",
    ],
    stack: ["Python", "FastAPI", "Qdrant", "BM25", "bge-small", "Groq", "Docker"],
    accent: "rgba(45, 212, 191, 0.22)",
  },
  {
    name: "CorrosionSense",
    tagline: "Visual inspection that scores rust by severity",
    tag: "Computer vision",
    points: [
      "Six stages behind one REST endpoint: validate, detect with YOLOv8, measure, score, add climate context, plan the fix.",
      "Gemini writes remediation advice with a rule-based fallback. 98 pytest tests.",
    ],
    stack: ["YOLOv8", "OpenCV", "FastAPI", "Gemini", "Next.js", "MongoDB"],
    href: "https://github.com/ayan237/corrosion-iot",
    accent: "rgba(251, 146, 60, 0.20)",
  },
  {
    name: "GoDrishti",
    tagline: "Early mastitis warnings for dairy herds",
    tag: "Smart India Hackathon 2026",
    points: [
      "Backend for a team of six: 9-table PostgreSQL schema, JWT auth, multi-farm isolation.",
      "Sensor pipeline over motion, skin temperature, sound and climate, with a pluggable risk engine.",
    ],
    stack: ["FastAPI", "SQLAlchemy", "Alembic", "PostgreSQL", "Render"],
    href: "https://github.com/jamadarfaijan985-star/gaudrishti",
    accent: "rgba(163, 230, 53, 0.18)",
  },
  {
    name: "MoodSync",
    tagline: "Playlists picked from your face and your words",
    tag: "Vision + NLP",
    points: [
      "Next.js client, Express gateway and Flask inference service across 16 REST endpoints.",
      "DeepFace reads expression; VADER and TextBlob read text. Both map to Spotify and YouTube.",
    ],
    stack: ["DeepFace", "OpenCV", "VADER", "Flask", "Next.js", "MongoDB"],
    href: "https://github.com/ayan237/ai_music_predictor",
    accent: "rgba(232, 121, 249, 0.20)",
  },
  {
    name: "CashFlow Intelligence",
    tagline: "Forecasts ATM cash demand before it runs out",
    tag: "Forecasting · Hackathon",
    points: ["Learns from past withdrawals to schedule loading and cut stock-outs."],
    stack: ["Python", "scikit-learn", "Pandas"],
    href: "https://github.com/ayan237/atm_optimization_system",
    accent: "rgba(96, 165, 250, 0.22)",
  },
];

export const pipeline = [
  ["Ingest", "Headings, tables as Markdown, scanned pages through OCR."],
  ["Chunk", "Structure-aware chunks, re-indexed incrementally."],
  ["Retrieve", "Dense embeddings and BM25, fused with Reciprocal Rank Fusion."],
  ["Rerank", "A cross-encoder reorders; a calibrated score gate abstains."],
  ["Answer", "A Groq LLM streams over SSE, citing each page."],
  ["Guard", "PAN and Aadhaar masking, prompt-injection checks, rate limits, tracing."],
] as const;

export const evals = [
  { label: "Recall@5", value: 98, suffix: "%", decimals: 0, note: "Dense only: 93%" },
  { label: "MRR", value: 0.91, suffix: "", decimals: 2, note: "Dense only: 0.85" },
  { label: "Answer correctness", value: 93, suffix: "%", decimals: 0, note: "LLM-judged" },
  { label: "Faithfulness", value: 100, suffix: "%", decimals: 0, note: "No claim beyond sources" },
  { label: "Correct abstention", value: 100, suffix: "%", decimals: 0, note: "On unanswerable questions" },
];

export const record = [
  {
    when: "2026",
    title: "Hackathons",
    where: "SIH 2026 finals with InnovX · HackOrbit, 3rd place",
    detail: "Two national hackathons. Built GoDrishti's backend for the Smart India Hackathon finals.",
  },
  {
    when: "2025 — now",
    title: "B.Tech, AI and Data Science",
    where: "Ajinkya DY Patil University, Pune",
    detail: "CGPA 8.64. President of CyberKhoj, the cybersecurity club: sessions on OSINT, CTFs and deepfake voice cloning.",
  },
  {
    when: "2023",
    title: "Machine Learning Engineer Intern",
    where: "V Analytics, Nashik · Mar — Sep",
    detail: "Trained, tuned and deployed ML models for business use cases.",
  },
  {
    when: "2022 — 25",
    title: "Diploma, AI and Machine Learning",
    where: "K. K. Wagh Polytechnic, Nashik",
    detail: "Graduated with 84.44%. On the side, founded and ran Streetverse, a streetwear brand: Shopify, branding, Meta ads.",
  },
];

export const toolkit = [
  ["Languages", "Python, TypeScript, JavaScript, SQL"],
  ["GenAI & LLMs", "RAG, hybrid search, cross-encoder reranking, Qdrant, LLM evals, Groq & Gemini APIs"],
  ["ML & Vision", "YOLOv8, OpenCV, DeepFace, TensorFlow, scikit-learn, Pandas, NumPy, Tesseract OCR"],
  ["Backend & Data", "FastAPI, Flask, Express, SSE, JWT, SQLAlchemy, PostgreSQL, MongoDB, pytest"],
  ["Cloud & DevOps", "Docker, Compose, AWS EC2 & S3, Vercel, Render, Git"],
  ["Frontend & IoT", "Next.js, React, Tailwind, ESP boards, MPU6050, DS18B20, DHT22"],
] as const;

export const marquee = ["RAG", "LLM evals", "YOLOv8", "FastAPI", "Qdrant", "OpenCV", "Docker", "Next.js", "PostgreSQL"];
