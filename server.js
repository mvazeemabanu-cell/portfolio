const express = require('express');
const cors = require('cors');
const fs = require('fs');

const app = express();
app.use(cors());
app.use(express.json());

// POST route - save contact form message
app.post('/contact', (req, res) => {
  try {
    const { name, email, message } = req.body;
    
    // Read existing messages
    let messages = [];
    if (fs.existsSync('messages.json')) {
      messages = JSON.parse(fs.readFileSync('messages.json'));
    }
    
    // Add new message
    messages.push({ name, email, message, date: new Date() });
    
    // Save to file
    fs.writeFileSync('messages.json', JSON.stringify(messages));
    
    res.json({ success: true, message: 'Message saved!' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// GET route
app.get('/messages', (req, res) => {
  let messages = [];
  if (fs.existsSync('messages.json')) {
    messages = JSON.parse(fs.readFileSync('messages.json'));
  }
  res.json(messages);
});

app.listen(3000, () => {
  console.log('Server running on port 3000!');
});