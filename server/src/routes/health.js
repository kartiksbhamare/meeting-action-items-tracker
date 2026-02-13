import { Router } from 'express';
import OpenAI from 'openai';

export const healthRouter = Router();

healthRouter.get('/', async (req, res) => {
  const db = req.app.get('db');
  const result = {
    backend: 'ok',
    database: 'unknown',
    llm: 'unknown',
  };

  // Check database
  try {
    db.prepare('SELECT 1').get();
    result.database = 'ok';
  } catch (err) {
    result.database = 'error';
  }

  // Check LLM (Groq or OpenAI)
  const groqKey = process.env.GROQ_API_KEY;
  const openaiKey = process.env.OPENAI_API_KEY;
  if (groqKey || openaiKey) {
    try {
      const client = groqKey
        ? new OpenAI({ apiKey: groqKey, baseURL: 'https://api.groq.com/openai/v1' })
        : new OpenAI({ apiKey: openaiKey });
      const model = groqKey ? 'llama-3.3-70b-versatile' : 'gpt-4o-mini';
      await client.chat.completions.create({
        model,
        messages: [{ role: 'user', content: 'Say "ok"' }],
        max_tokens: 5,
      });
      result.llm = 'ok';
    } catch (err) {
      result.llm = 'error';
    }
  } else {
    result.llm = 'no_key';
  }

  res.json(result);
});
