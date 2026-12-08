export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  try {
    const NGROK_URL = "https://exerciser-primer-compile.ngrok-free.dev"; 
    const response = await fetch(`${NGROK_URL}/report`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'ngrok-skip-browser-warning': 'true' },
      body: JSON.stringify(req.body)
    });
    return res.status(response.status).json(await response.json());
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
    }
