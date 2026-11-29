const express = require("express");
const app = express();
const PORT = 3000;

// Middleware to parse incoming JSON bodies
app.use(express.json());

// Allow frontend apps (like Lab 7 fetch) to call this API without CORS errors
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE");
  res.header("Access-Control-Allow-Headers", "Content-Type");
  next();
});

// Simple in-memory storage using an array of post objects
let posts = [
  {
    id: 1,
    author: "Ahmed",
    content: "Hello world! This is my first tweet.",
    comments: [
      { id: 1, author: "Sara", text: "Welcome to mini-Twitter!" }
    ]
  }
];

let nextPostId = 2;
let nextCommentId = 2;

// 1. Read all posts -> GET /posts
app.get("/posts", (req, res) => {
  res.json(posts);
});

// 2. Upload a post -> POST /posts
app.post("/posts", (req, res) => {
  const author = req.body.author || "Anonymous";
  const content = req.body.content || req.body.text;

  if (!content) {
    return res.status(400).json({ error: "Post content is required" });
  }

  const newPost = {
    id: nextPostId++,
    author: author,
    content: content,
    comments: []
  };

  posts.push(newPost);
  res.status(201).json(newPost);
});

// 3. Edit a post -> PUT /posts/:id
app.put("/posts/:id", (req, res) => {
  const postId = Number(req.params.id);
  const post = posts.find((p) => p.id === postId);

  if (!post) {
    return res.status(404).json({ error: "Post not found" });
  }

  const newContent = req.body.content || req.body.text;
  if (newContent) {
    post.content = newContent;
  }
  if (req.body.author) {
    post.author = req.body.author;
  }

  res.json(post);
});

// 4. Delete a post -> DELETE /posts/:id
app.delete("/posts/:id", (req, res) => {
  const postId = Number(req.params.id);
  const index = posts.findIndex((p) => p.id === postId);

  if (index === -1) {
    return res.status(404).json({ error: "Post not found" });
  }

  posts.splice(index, 1);
  res.json({ message: "Post deleted successfully" });
});

// 5. Read post comments -> GET /posts/:id/comments
app.get("/posts/:id/comments", (req, res) => {
  const postId = Number(req.params.id);
  const post = posts.find((p) => p.id === postId);

  if (!post) {
    return res.status(404).json({ error: "Post not found" });
  }

  res.json(post.comments);
});

// 6. Add a comment to a post -> POST /posts/:id/comments
app.post("/posts/:id/comments", (req, res) => {
  const postId = Number(req.params.id);
  const post = posts.find((p) => p.id === postId);

  if (!post) {
    return res.status(404).json({ error: "Post not found" });
  }

  const author = req.body.author || "Anonymous";
  const text = req.body.text || req.body.content;

  if (!text) {
    return res.status(400).json({ error: "Comment text is required" });
  }

  const newComment = {
    id: nextCommentId++,
    author: author,
    text: text
  };

  post.comments.push(newComment);
  res.status(201).json(newComment);
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});