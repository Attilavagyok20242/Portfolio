const express = require('express');
const fs = require('fs');
const path = require('path');

const router = express.Router();
const messagesPath = path.join(__dirname, '..', 'data', 'messages.json');

function readMessages() {
  const raw = fs.readFileSync(messagesPath, 'utf-8');
  return JSON.parse(raw);
}

function writeMessages(messages) {
  fs.writeFileSync(messagesPath, JSON.stringify(messages, null, 2), 'utf-8');
}

router.post('/', (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Minden mező kitöltése kötelező (name, email, message).' });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: 'Érvénytelen email cím.' });
    }

    const messages = readMessages();
    const newMessage = {
      id: messages.length + 1,
      name,
      email,
      message,
      createdAt: new Date().toISOString()
    };

    messages.push(newMessage);
    writeMessages(messages);

    res.status(201).json({
      success: true,
      message: 'Üzenet sikeresen elküldve!',
      data: newMessage
    });
  } catch (error) {
    res.status(500).json({ error: 'Nem sikerült elmenteni az üzenetet.' });
  }
});

router.get('/', (req, res) => {
  try {
    const messages = readMessages();
    res.json(messages);
  } catch (error) {
    res.status(500).json({ error: 'Nem sikerült betölteni az üzeneteket.' });
  }
});

module.exports = router;
