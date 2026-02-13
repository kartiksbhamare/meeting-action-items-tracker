# Prompts Used for App Development

This document records prompts used during development. No API keys, agent responses, or sensitive data are included.

---

## Project Setup

- "Implement the plan as specified... Do NOT edit the plan file itself."

---

## LLM Extraction

- Prompt sent to the model for action item extraction:

```
You are an assistant that extracts action items from meeting transcripts.
Given the following meeting transcript, output a JSON array of action items.
Each item must have: task (string), owner (string or null if not found), dueDate (YYYY-MM-DD or null if not found).
Output ONLY valid JSON, no other text. If there are no action items, return [].
Transcript:
{transcript}
```

---

## Code Generation

- "Create Express server with health endpoint, DB schema (SQLite), and CORS"
- "Implement LLM extraction service and POST /api/transcripts endpoint"
- "Implement CRUD endpoints for items and GET transcripts history"
- "Create React+Vite app with routing and API client"
- "Build Home, Transcript, Action Items, History, and Status pages"
- "Add validation and error handling for empty input and API failures"
- "Add Dockerfile and docker-compose for one-command run"
- "Write README, AI_NOTES, ABOUTME, PROMPTS_USED, .env.example"
