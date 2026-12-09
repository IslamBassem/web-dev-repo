require("dotenv").config();

const dns = require("node:dns");
const express = require("express");
const mongoose = require("mongoose");

const dnsServers = (process.env.MONGODB_DNS_SERVERS)
  .split(",")
  .map((server) => server.trim())
  .filter(Boolean);

if (dnsServers.length > 0) {
  dns.setServers(dnsServers);
}

const app = express();
const PORT = 3000;
const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/lesson5";

app.use(express.json());

const postSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    content: { type: String, required: true },
  },
  {
    toJSON: {
      transform: (_document, post) => {
        post.id = post._id.toString();
        delete post._id;
        delete post.__v;
        return post;
      },
    },
  }
);

const Post = mongoose.model("Post", postSchema);

app.get("/posts", async (req, res) => {
  const posts = await Post.find().sort({ _id: 1 });
  res.json(posts);
});

app.post("/posts", async (req, res) => {
  const { title, content } = req.body || {};

  if (!title || !content) {
    return res.status(400).json({ message: "Title and content are required." });
  }

  const post = await Post.create({ title, content });
  res.status(201).json(post);
});

app.put("/posts/:id", async (req, res) => {
  if (!mongoose.isObjectIdOrHexString(req.params.id)) {
    return res.status(404).json({ message: "Post not found." });
  }

  const post = await Post.findById(req.params.id);

  if (!post) {
    return res.status(404).json({ message: "Post not found." });
  }

  const { title, content } = req.body || {};

  if (!title || !content) {
    return res.status(400).json({ message: "Title and content are required." });
  }

  post.title = title;
  post.content = content;

  await post.save();
  res.json(post);
});

app.delete("/posts/:id", async (req, res) => {
  if (!mongoose.isObjectIdOrHexString(req.params.id)) {
    return res.status(404).json({ message: "Post not found." });
  }

  const post = await Post.findByIdAndDelete(req.params.id);

  if (!post) {
    return res.status(404).json({ message: "Post not found." });
  }

  res.json({ message: "Post deleted.", post });
});

app.use((err, req, res, next) => {
  console.error(err);
  if (res.headersSent) {
    return next(err);
  }

  const status = err.status || 500;
  const message =
    status === 400 ? "Invalid request." : "Internal server error.";
  res.status(status).json({ message });
});

async function startServer() {
  try {
    await mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 5000 });
    app.listen(PORT, () => {
      console.log(`Server is running at http://localhost:${PORT}`);
      console.log("Connected to MongoDB.");
    });
  } catch (error) {
    console.error(
      "Failed to connect to MongoDB. Start MongoDB or set MONGODB_URI to a reachable database."
    );
    console.error(error);
    process.exitCode = 1;
  }
}

startServer();
