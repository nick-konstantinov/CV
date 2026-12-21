require('dotenv').config({ path: '.env.local' });

const express = require('express');
const path = require('path');

const contactHandler = require('./api/contact');
const chatHandler = require('./api/chat');
const { applyCors } = require('./api/_lib/cors');

const app = express();
app.use(express.json({ limit: '1mb' }));
app.use(express.static(path.join(__dirname, 'src')));

app.all('/api/contact', (req, res) => contactHandler(req, res));
app.all('/api/chat', (req, res) => chatHandler(req, res));

function health(req, res) {
  if (applyCors(req, res, 'GET, HEAD, OPTIONS')) return;
  res.set('Cache-Control', 'no-store').json({ ok: true });
}
app.route('/health').options(health).get(health);

const PORT = process.env.PORT || 3000;
app.listen(PORT, process.env.CV_BIND_HOST, () => {
  console.log(`Local dev server running at http://localhost:${PORT}`);
});
