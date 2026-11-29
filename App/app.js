const express = require('express');
const app = express();

app.use(express.static(__dirname + '/css'));

app.use(express.json());

app.get('/', (req, res) => {
  res.sendFile(__dirname + "/html/main.html");
})

app.get('/status', (req, res) => {
  res.json({
    status: 'Running',
    timestamp: new Date().toISOString()
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));