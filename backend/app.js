const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB — 'mongo-db' is the service name in docker-compose.yml
mongoose.connect('mongodb://mongo-db:27017/taskmanager')
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.log('MongoDB error:', err));

// Task schema
const Task = mongoose.model('Task', new mongoose.Schema({
  title: String,
  createdAt: { type: Date, default: Date.now }
}));

// Get all tasks
app.get('/tasks', async (req, res) => {
  const tasks = await Task.find().sort({ createdAt: -1 });
  res.json(tasks);
});

// Add a new task
app.post('/tasks', async (req, res) => {
  const task = new Task({ title: req.body.title });
  await task.save();
  res.json(task);
});

app.listen(5001, () => console.log('Backend running on port 5000'));