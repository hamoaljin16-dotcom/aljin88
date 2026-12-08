export default async function handler(req, res) {
  // السماح للموقع بالاتصال
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  try {
    // ⚠️ هنا تحط لينك Ngrok بتاعك
    const NGROK_URL = "https://exerciser-primer-compile.ngrok-free.dev";
    
    const response = await fetch(`${NGROK_URL}/report`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        // الهيدر ده عشان نتخطى صفحة التحذير بتاعة Ngrok
        'ngrok-skip-browser-warning': 'true'
      },
      body: JSON.stringify(req.body)
    });

    const data = await response.json();
    return res.status(response.status).json(data);
  } catch (error) {
    console.error("Proxy Error:", error);
    return res.status(500).json({ error: error.message });
  }
      }
