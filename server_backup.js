const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');
const bodyParser = require('body-parser');
const multer = require('multer');
const { S3Client, PutObjectCommand } = require('@aws-sdk/client-s3');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, { cors: { origin: '*' } });
const upload = multer();

app.use(cors());
app.use(bodyParser.json());

const PORT = process.env.PORT ? process.env.PORT : 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});


// AWS S3 client
const s3 = new S3Client({ region: 'us-east-1' });
const BUCKET_NAME = 'mixjammer-bucket'; // replace with your bucket name

// Mock data
let activeMusicians = new Set();
let musicians = [];
let bands = [];
let jamSessions = [];

// API routes
app.post('/create-profile', (req, res) => {
  const { userId, name, instrument, genre, language, location, age, skillLevel } = req.body;
  musicians.push({ userId, name, instrument, genre, language, location, age, skillLevel });
  res.status(200).send('Profile created successfully');
});

app.post('/upload-track', upload.single('file'), async (req, res) => {
  const file = req.file;
  const { bandName } = req.body;

  if (!file) return res.status(400).send('No file uploaded');

  try {
    const command = new PutObjectCommand({
      Bucket: BUCKET_NAME,
      Key: "\\/_\\",

      Body: file.buffer,
      ContentType: file.mimetype,
      ACL: 'public-read'
    });
    const result = await s3.send(command);
    res.status(200).send(result);
  } catch (err) {
    console.error(err);
    res.status(500).send('Error uploading file');
  }
});

app.get('/quick-stats', (req, res) => {
  res.status(200).send({
    activeMusicians: activeMusicians.size,
    activeBands: bands.length,
    activeJamSessions: jamSessions.filter(session => session.status === 'in progress').length
  });
});

// Socket.io real-time updates
io.on('connection', (socket) => {
  console.log('New client connected');

  socket.on('join-session', (sessionId) => {
    socket.join(sessionId);
    io.to(sessionId).emit('new-participant', 'A new musician has joined the session!');
  });

  socket.on('leave-session', (sessionId) => {
    socket.leave(sessionId);
    io.to(sessionId).emit('participant-left', 'A musician has left the session.');
  });

  socket.on('disconnect', () => {
    console.log('Client disconnected');
  });
});

// Start server
server.listen(port, () => console.log(\Server running on port \\));
app.get('/api/sessions', (req, res) => {
    res.json([
        { name: 'Morning Jam', genre: 'Rock' },
        { name: 'Evening Blues', genre: 'Blues' },
        { name: 'Jazz Nights', genre: 'Jazz' }
    ]);
});
