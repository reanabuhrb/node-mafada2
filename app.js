const express = require('express');
const app = express();
const PORT = 3000;

// Middleware לרישום בקשות - מוחל על כל המסלולים
function logger(req, res, next) {
  const now = new Date().toLocaleString('he-IL');
  console.log(`[${now}] ${req.method} ${req.originalUrl}`);
  next();
}

// Middleware לבדיקת הרשאות - מוחל רק על /admin
function checkAuth(req, res, next) {
  if (req.query.user === 'admin') {
    return next();
  }
  res.status(403).send('Access Denied');
}

app.use(logger);

app.get('/', (req, res) => {
  res.send('ברוכים הבאים לדף הבית!');
});

app.get('/admin', checkAuth, (req, res) => {
  res.send('ברוכים הבאים לעמוד הניהול!');
});

app.get('/public', (req, res) => {
  res.send('זהו דף ציבורי.');
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
