const express = require('express');
const app = express();
app.get('/', (req, res) => {
  res.send('home api');
});
app.get('/login', (req, res) => {
    res.send('login feature');
});
app.listen(3000,"0.0.0.0", () => {
  console.log('Server started');
});
