/**
 * HackersvellA - Backend API (starter)
 * Run: node index.js
 * Note: This is a minimal scaffold. Implement full endpoints per PRD.
 */
const express = require('express');
const app = express();
app.use(express.json());

app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.listen(8080, () => console.log('Backend API listening on 8080'));
