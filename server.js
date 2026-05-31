const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

const data = [
  { id: 1, name: 'Alice' },
  { id: 2, name: 'Bob' },
  { id: 3, name: 'Charlie' },
];

app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/list', (req, res) => {
  res.json(data);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
