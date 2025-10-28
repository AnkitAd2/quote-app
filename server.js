const express = require('express');
const fs = require('fs');
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static('public'));

const DB_FILE = 'favorites.json';
let favorites = [];

if (fs.existsSync(DB_FILE)) {
  favorites = JSON.parse(fs.readFileSync(DB_FILE));
} else {
  fs.writeFileSync(DB_FILE, '[]');
}

const quotes = [
  "Code never lies, comments sometimes do.",
  "Stay hungry, stay foolish.",
  "The best error message is the one that never shows up."
];

app.get('/api/quote', (req, res) => {
  const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
  res.json({ quote: randomQuote });
});

app.get('/api/favorites', (req, res) => {
  res.json(favorites);
});

app.post('/api/favorites', (req, res) => {
  const { quote } = req.body;
  if (!favorites.includes(quote)) {
    favorites.push(quote);
    fs.writeFileSync(DB_FILE, JSON.stringify(favorites, null, 2));
  }
  res.json(favorites);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});