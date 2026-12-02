export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PATCH, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'apikey, Authorization, Content-Type, Prefer');
  if (req.method === 'OPTIONS') return res.status(200).end();
  const fullUrl = 'https://dcbaqqncoeowyqikftl.supabase.co' + req.url.replace('/api', '');
  const response = await fetch(fullUrl, {
    method: req.method,
    headers: {
      'apikey': req.headers['apikey'] || '',
      'Authorization': req.headers['authorization'] || '',
      'Content-Type': 'application/json',
      'Prefer': req.headers['prefer'] || ''
    },
    body: ['GET','HEAD'].includes(req.method) ? undefined : JSON.stringify(req.body)
  });
  const data = await response.text();
  res.status(response.status).send(data);
}
