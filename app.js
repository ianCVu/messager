const express = require('express');
const app = express();
app.use(express.json());
let messages = [];
app.get('/', function(req, res) {
  res.json(messages);
});
app.post('/push', function(req, res) {
  let message = {
    "date" : new Date(),
    "content" : req.body.content,
    "ip" : req.ip
  };
  messages.push(message);
});
app.listen(3000);
