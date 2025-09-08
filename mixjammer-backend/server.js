const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');
const bodyParser = require('body-parser');
const { S3Client, PutObjectCommand } = require('@aws-sdk/client-s3');

const app = express();
const server = http.createServer(app);
const io = socketIo(server);

app.use(cors());
app.use(bodyParser.json());

const port = 3000;

// AWS S3 v3 setup
const s3 = new S3Client({ region: 'us-east-1' });
const BUCKET_NAME = 'mixjammer-bucket'; // replace with your bucket name

// Mock Data
let activeMusicians = new Set();
let musicians = [];
let bands = [];
let jamSessions = [];
let studioSessions = [];

// Create Profile
app.post('/create-profile', (req, res) => {
  const { userId, name, instrument, genre, language, location, age, skillLevel } = req.body;
  musicians.push({ userId, name, instrument, genre, language, location, age, skillLevel });
  res.status(200).send('Profile created successfully');
});

// Upload Track
app.post('/upload-track', async (req, res) => {
  const { file, bandName } = req.body;

  if (!file || !bandName) return res.status(400).send('File and bandName required');

  const params = {
    Bucket: BUCKET_NAME,
    Key: ${bandName}/_,
    Body: file.data,
    ContentType: file.type,
    ACL: 'public-read',
  };

  try {
    const result = await s3.send(new PutObjectCommand(params));
    res.status(200).send(result);
  } catch (err) {
    console.error(err);
    res.status(500).send('Upload failed');
  }
});

// Real-time updates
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
  socket.on('disconnect', () => console.log('Client disconnected'));
});

// Quick Stats
app.get('/quick-stats', (req, res) => {
  const stats = {
    activeMusicians: activeMusicians.size,
    activeBands: bands.length,
    activeJamSessions: jamSessions.filter(s => s.status === 'in progress').length
  };
  res.status(200).send(stats);
});

// Start server
server.listen(port, () => console.log(Server running on port ));
