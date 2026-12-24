const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('Hello from YYYY Render app with TikTok Auth!');
});

app.get('/auth/callback', (req, res) => {
  res.send('TikTok auth callback received successfully.');
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
