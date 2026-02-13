# AI Notes

## What I Used AI For

- **Initial scaffolding**: Cursor generated the project structure, Express routes, React components, and API client.
- **LLM integration**: Prompt design for extracting action items from transcripts (structured JSON output).
- **Error handling**: Suggestions for network errors, empty input validation, and API error display.
- **Docker setup**: Dockerfile and docker-compose configuration for one-command deployment.

## What I Checked Myself

- **Code correctness**: Reviewed all routes, database schema, and frontend logic.
- **API contracts**: Verified request/response shapes match between client and server.
- **Security**: Ensured no API keys in code; `.env.example` only.
- **UX flow**: Tested paste → extract → manage flow manually.
- **Documentation**: Wrote README and this file based on actual implementation.

## LLM and Provider

- **Provider**: OpenAI
- **Model**: GPT-4o-mini
- **Why**: Good balance of cost and quality for structured extraction; reliable API; widely documented.
