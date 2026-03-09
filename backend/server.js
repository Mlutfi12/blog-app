const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = parseInt(process.env.PORT) || 8005;
const DATA_FILE = path.join(__dirname, 'posts.json');

// Middleware
app.use(cors());
app.use(express.json());

// Serve static files from ./dist
app.use(express.static(path.join(__dirname, 'dist')));

// In-memory storage with file persistence
let posts = [];

// Load posts from file on startup
function loadPosts() {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const data = fs.readFileSync(DATA_FILE, 'utf8');
      posts = JSON.parse(data);
      console.log(`Loaded ${posts.length} posts from file`);
    }
  } catch (err) {
    console.error('Error loading posts:', err.message);
    posts = [];
  }
}

// Save posts to file
function savePosts() {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(posts, null, 2));
  } catch (err) {
    console.error('Error saving posts:', err.message);
  }
}

// Initialize data
loadPosts();

// GET /api/posts - Get all posts
app.get('/api/posts', (req, res) => {
  res.json({
    success: true,
    count: posts.length,
    data: posts
  });
});

// GET /api/posts/:id - Get single post
app.get('/api/posts/:id', (req, res) => {
  const post = posts.find(p => p.id === parseInt(req.params.id));
  
  if (!post) {
    return res.status(404).json({
      success: false,
      error: 'Post not found'
    });
  }
  
  res.json({
    success: true,
    data: post
  });
});

// POST /api/posts - Create new post
app.post('/api/posts', (req, res) => {
  const { title, content, author } = req.body;
  
  if (!title || title.trim() === '') {
    return res.status(400).json({
      success: false,
      error: 'Title is required'
    });
  }
  
  if (!content || content.trim() === '') {
    return res.status(400).json({
      success: false,
      error: 'Content is required'
    });
  }
  
  const newPost = {
    id: posts.length > 0 ? Math.max(...posts.map(p => p.id)) + 1 : 1,
    title: title.trim(),
    content: content.trim(),
    author: author || 'Anonymous',
    createdAt: new Date().toISOString()
  };
  
  posts.push(newPost);
  savePosts();
  
  res.status(201).json({
    success: true,
    data: newPost
  });
});

// GET /health - Health check
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    service: 'blog-api'
  });
});

// GET / - Serve index.html or API info
app.get('/', (req, res) => {
  res.json({
    service: 'Blog API',
    version: '1.0.0',
    endpoints: {
      'GET /api/posts': 'Get all posts',
      'GET /api/posts/:id': 'Get single post',
      'POST /api/posts': 'Create new post',
      'GET /health': 'Health check'
    },
    staticFiles: 'Served from ./dist on port ' + PORT
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`📝 Blog API server running on http://localhost:${PORT}`);
  console.log(`📁 Serving static files from: ${path.join(__dirname, 'dist')}`);
  console.log(`📝 Endpoints:`);
  console.log(`   GET  /api/posts     - Get all posts`);
  console.log(`   GET  /api/posts/:id - Get single post`);
  console.log(`   POST /api/posts     - Create new post`);
  console.log(`   GET  /health        - Health check`);
});
