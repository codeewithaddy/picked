const express = require('express');
const router = express.Router();

router.post('/create', (req, res) => {
  res.json({ roomCode: 'ABCDEF' });
});

router.post('/join', (req, res) => {
  res.json({ message: 'Joined room' });
});

router.get('/:roomCode', (req, res) => {
  res.json({ message: 'Room info' });
});

module.exports = router;
