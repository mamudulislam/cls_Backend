const Post = require("../models/Post");

// Create a post
const createPost = async (req, res) => {
  const { firstName, lastName, dateOfBirth, email, description } = req.body;
  try {
    const post = await Post.create({ firstName, lastName, dateOfBirth, email, description });
    res.status(201).json(post);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Get all posts
const getPosts = async (req, res) => {
  const posts = await Post.find().sort({ createdAt: -1 });
  res.json(posts);
};

// Update a post
const updatePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });

    const { firstName, lastName, dateOfBirth, email, description } = req.body;
    post.firstName = firstName || post.firstName;
    post.lastName = lastName || post.lastName;
    post.dateOfBirth = dateOfBirth || post.dateOfBirth;
    post.email = email || post.email;
    post.description = description || post.description;

    await post.save();
    res.json(post);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Delete a post
const deletePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });

    await post.deleteOne(); // ✅ fixed remove()
    res.json({ message: "Post deleted" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

module.exports = { createPost, getPosts, updatePost, deletePost };
