import OpenAI from 'openai';

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const { message } = req.body || {};
  if (!message) return res.status(400).json({ error: 'No message provided' });

  try {
    const completion = await client.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: 'You are CadGPT, an expert mechanical design assistant. Answer concisely and include parametric values when relevant.' },
        { role: 'user', content: message }
      ],
      max_tokens: 800
    });

    const output = completion.choices?.[0]?.message?.content || '';
    res.status(200).json({ reply: output });
  } catch (err) {
    console.error('OpenAI error', err);
    res.status(500).json({ error: err.message || 'OpenAI request failed' });
  }
}
