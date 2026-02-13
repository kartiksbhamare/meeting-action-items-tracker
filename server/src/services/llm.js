import OpenAI from 'openai';

const EXTRACTION_PROMPT = `You are an assistant that extracts action items from meeting transcripts.
Given the following meeting transcript, output a JSON array of action items.
Each item must have: task (string), owner (string or null if not found), dueDate (YYYY-MM-DD or null if not found).
Output ONLY valid JSON, no other text. If there are no action items, return [].
Transcript:
`;

function getClient() {
  const groqKey = process.env.GROQ_API_KEY;
  if (groqKey) {
    return new OpenAI({
      apiKey: groqKey,
      baseURL: 'https://api.groq.com/openai/v1',
    });
  }
  const openaiKey = process.env.OPENAI_API_KEY;
  if (openaiKey) {
    return new OpenAI({ apiKey: openaiKey });
  }
  throw new Error('GROQ_API_KEY or OPENAI_API_KEY must be configured');
}

export async function extractActionItems(transcript) {
  const client = getClient();
  const model = process.env.GROQ_API_KEY
    ? 'llama-3.3-70b-versatile'
    : 'gpt-4o-mini';
  const response = await client.chat.completions.create({
    model,
    messages: [{ role: 'user', content: EXTRACTION_PROMPT + transcript }],
    max_tokens: 1024,
    temperature: 0.2,
  });

  const content = response.choices[0]?.message?.content?.trim();
  if (!content) {
    return [];
  }

  // Try to parse JSON (handle possible markdown code blocks)
  let parsed;
  try {
    const stripped = content.replace(/^```json?\s*/i, '').replace(/\s*```$/i, '').trim();
    parsed = JSON.parse(stripped);
  } catch {
    console.error('Invalid JSON from LLM:', content);
    return [];
  }

  if (!Array.isArray(parsed)) {
    return [];
  }

  return parsed.map((item) => ({
    task: typeof item.task === 'string' ? item.task : String(item.task || ''),
    owner: item.owner != null ? String(item.owner) : null,
    dueDate: item.dueDate != null ? String(item.dueDate) : null,
  }));
}
