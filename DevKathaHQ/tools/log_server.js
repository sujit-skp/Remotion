const http = require('http');
const fs = require('fs');
const path = require('path');

const LOG_FILE = path.join(__dirname, '..', 'extension_live.log');
fs.writeFileSync(LOG_FILE, `=== DevKathaHQ Auto-Pilot Live Log Started at ${new Date().toISOString()} ===\n`, 'utf8');

const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  if (req.method === 'POST' && req.url === '/log') {
    let body = '';
    req.on('data', chunk => { body += chunk; });
    req.on('end', () => {
      try {
        const data = JSON.parse(body);
        const line = `[${data.time || new Date().toLocaleTimeString()}] [${(data.level || 'info').toUpperCase()}] ${data.msg}\n`;
        fs.appendFileSync(LOG_FILE, line, 'utf8');
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: true }));
      } catch (e) {
        res.writeHead(400);
        res.end();
      }
    });
  } else {
    res.writeHead(404);
    res.end();
  }
});

server.listen(7890, '127.0.0.1', () => {
  console.log(`[Log Server] Listening on http://127.0.0.1:7890 -> writing to ${LOG_FILE}`);
});
