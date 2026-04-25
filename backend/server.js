const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/cie3DB')
.then(() => console.log("DB Connected"));
const Post = require('./models/Post');
// Create Post (run only once)
app.get('/create', async (req, res) => {
  const post = new Post({
    content: "This is my CIE-3 post"
  });

  await post.save();
  res.send(post);
});

// Like Post
app.post('/like/:id', async (req, res) => {
  const post = await Post.findById(req.params.id);

  post.likes.push({ username: req.body.username });

  await post.save();
  res.json(post);
});

// Comment Post
app.post('/comment/:id', async (req, res) => {
  const post = await Post.findById(req.params.id);

  post.comments.push({
    username: req.body.username,
    text: req.body.text
  });

  await post.save();
  res.json(post);
});

// Get Post
app.get('/post/:id', async (req, res) => {
  const post = await Post.findById(req.params.id);
  res.json(post);
});

app.listen(5000, () => console.log("Server running"));