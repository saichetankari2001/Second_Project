export const PROJECT_DETAILS = {
  jobtrackr: {
    liveUrl: 'https://dnl9xt0xqqaqf.cloudfront.net',
    summary: 'Job application tracker with a Kanban board, interview-rate insights and AI-drafted follow-up emails. React + TypeScript frontend, Python FastAPI API, AWS infrastructure in Terraform.',
    highlights: [
      'Drag-and-drop Kanban board (mouse, touch and keyboard), plus insights on which resume versions and role types lead to interviews.',
      'AI follow-up emails drafted by an LLM through a Python FastAPI service on AWS Lambda; the API key stays server-side and the prompt is built only from validated fields.',
      'Live on AWS: S3, CloudFront, API Gateway, Lambda, IAM and a budget alert, all defined in Terraform and deployed by GitHub Actions using OIDC, with no stored AWS keys.',
      'Over 120 automated tests (Vitest + pytest), including keyboard drag and drop and timezone-safe dates, run in CI on every push.',
    ],
  },
  'budget-buddy': {
    liveUrl: 'https://budget-buddy-1aur.vercel.app',
    summary: 'Full-stack personal finance app with a conversational AI budgeting agent. Next.js 14, TypeScript, PostgreSQL, Prisma.',
    highlights: [
      'AI agent with 10 tools (start budget cycles, log expenses, add bills, track savings); one message can trigger several tool calls across up to 5 reasoning rounds.',
      'Falls back to computed numbers when the LLM times out or fails, so the coach never goes silent.',
      'Daily AI coach check-ins via scheduled jobs and Web Push; JWT auth with ownership (IDOR) checks on every resource.',
      '133+ unit and end-to-end tests (Vitest, Playwright, axe-core accessibility checks) in GitHub Actions.',
    ],
  },
  'booking-api': {
    summary: 'Express + TypeScript REST API for managing bookings, backed by PostgreSQL via Prisma.',
    highlights: [
      'JWT-based authentication with bcrypt password hashing on every protected route.',
      'Prisma ORM against PostgreSQL, with migrations and a seed script for local development.',
      'Request validation with Zod, plus a Jest unit and integration test suite run in CI.',
      'Dockerized for local development and deployment via Docker Compose.',
    ],
  },
  'live-chat-room': {
    summary: 'Real-time chat room — FastAPI WebSocket backend, React + Vite + TypeScript frontend.',
    highlights: [
      'Every open browser tab holds a WebSocket connection; the backend broadcasts each message to all connected clients instantly.',
      'No accounts or login — just a typed nickname, so anyone can join and start chatting immediately.',
      'No persisted history by design — messages exist only for the current session, keeping the whole thing lightweight.',
    ],
  },
  Agent_Chintu: {
    summary: 'A free, tool-using AI chat agent built with Google Gemini, Gradio, and Tavily.',
    highlights: [
      'Gemini decides on its own when to call a tool — web search (Tavily), reading/writing files, or running Python code.',
      'File operations run inside a sandboxed workspace directory, never the wider filesystem.',
      'An iterative tool-calling loop lets Gemini chain multiple tool calls before producing a final answer.',
    ],
  },
}
