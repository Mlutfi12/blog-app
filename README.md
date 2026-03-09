# Blog App

A full-stack blog application with a React frontend and Express.js REST API backend.

## 🌐 Live Demo

**Public URL:** https://ec8d-2a02-4780-59-8a70-00-1.ngrok-free.app

---

## 📁 Project Structure

```
blog-app/
├── backend/          # Express.js REST API
│   ├── server.js     # Main server file
│   ├── posts.json    # Data persistence
│   ├── dist/         # Built static files
│   └── package.json
└── frontend/         # React + Vite frontend
    ├── src/
    │   ├── App.jsx   # Main app component
    │   ├── main.jsx
    │   └── index.css
    ├── index.html
    ├── vite.config.js
    └── package.json
```

---

## 🚀 Setup Instructions

### Prerequisites

- Node.js v18+ (v20 recommended)
- npm or yarn

### Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Start development server (with auto-reload)
npm run dev

# Start production server
npm start
```

The backend runs on **http://localhost:8005** by default.

### Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The frontend runs on **http://localhost:5173** by default (Vite default).

### Build & Deploy Static Files

The backend serves static files from `./dist`. To build the frontend and copy to backend:

```bash
# Build frontend
cd frontend
npm run build

# Copy built files to backend/dist
cp -r dist/* ../backend/dist/
```

---

## 📡 API Endpoints

### Base URL
```
http://localhost:8005
```

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/posts` | Get all blog posts |
| `GET` | `/api/posts/:id` | Get a single post by ID |
| `POST` | `/api/posts` | Create a new blog post |
| `GET` | `/health` | Health check endpoint |
| `GET` | `/` | API info |

### Request/Response Examples

#### Get All Posts
```bash
GET /api/posts
```
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "id": 1,
      "title": "Getting Started with React",
      "content": "React is a powerful library...",
      "author": "John Doe",
      "createdAt": "2024-01-15T10:30:00.000Z"
    }
  ]
}
```

#### Get Single Post
```bash
GET /api/posts/1
```
```json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "Getting Started with React",
    "content": "React is a powerful library...",
    "author": "John Doe",
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
}
```

#### Create New Post
```bash
POST /api/posts
Content-Type: application/json

{
  "title": "My First Blog Post",
  "content": "This is the content of my first post...",
  "author": "Jane Smith"
}
```
```json
{
  "success": true,
  "data": {
    "id": 2,
    "title": "My First Blog Post",
    "content": "This is the content of my first post...",
    "author": "Jane Smith",
    "createdAt": "2024-01-15T11:00:00.000Z"
  }
}
```

#### Post Not Found (404)
```bash
GET /api/posts/999
```
```json
{
  "success": false,
  "error": "Post not found"
}
```

#### Validation Error (400)
```bash
POST /api/posts
Content-Type: application/json

{
  "title": "",
  "content": ""
}
```
```json
{
  "success": false,
  "error": "Title is required"
}
```

#### Health Check
```bash
GET /health
```
```json
{
  "status": "ok",
  "timestamp": "2024-01-15T12:00:00.000Z",
  "service": "blog-api"
}
```

#### API Info
```bash
GET /
```
```json
{
  "service": "Blog API",
  "version": "1.0.0",
  "endpoints": {
    "GET /api/posts": "Get all posts",
    "GET /api/posts/:id": "Get single post",
    "POST /api/posts": "Create new post",
    "GET /health": "Health check"
  },
  "staticFiles": "Served from ./dist on port 8005"
}
```

### Request Parameters

#### Create Post (POST /api/posts)

| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| `title` | string | Yes | - | Post title (must not be empty) |
| `content` | string | Yes | - | Post content (must not be empty) |
| `author` | string | No | `"Anonymous"` | Author name |

---

## 🐳 Deployment

### Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `PORT` | `8005` | Server port |

### Production Deployment Steps

1. **Build the frontend:**
   ```bash
   cd frontend
   npm run build
   ```

2. **Copy static files to backend:**
   ```bash
   cp -r dist/* ../backend/dist/
   ```

3. **Deploy the backend:**
   - Deploy to a cloud provider (Heroku, Railway, Render, etc.)
   - The backend serves both API and static files

4. **Set environment variables:**
   - `PORT`: Configure the port for your hosting provider

### Docker Deployment (Optional)

Create a `Dockerfile` in the backend folder:

```dockerfile
FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install --production

COPY . .

EXPOSE 8005

ENV PORT=8005

CMD ["node", "server.js"]
```

Then build and run:

```bash
cd backend
docker build -t blog-app .
docker run -d -p 8005:8005 --name blog blog-app
```

### ngrok Tunnel (Development)

To expose your local server publicly during development:

```bash
# Install ngrok if not already installed
npm install -g ngrok

# Expose the backend
ngrok http 8005
```

The current public URL is: **https://ec8d-2a02-4780-59-8a70-00-1.ngrok-free.app**

---

## 🛠️ Tech Stack

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js
- **CORS:** Enabled for cross-origin requests
- **Data Storage:** JSON file persistence (`posts.json`)

### Frontend
- **Framework:** React 18
- **Routing:** React Router DOM
- **Build Tool:** Vite
- **Styling:** Tailwind CSS

---

## 📝 Features

- ✅ Create blog posts with title, content, and author
- ✅ View all blog posts
- ✅ View individual post details
- ✅ Persistent storage (JSON file)
- ✅ Responsive UI with Tailwind CSS
- ✅ Client-side routing with React Router
- ✅ RESTful API design
- ✅ Health check endpoint for monitoring
- ✅ Static file serving from backend

---

## 🔧 Development

### Running Both Services

Open two terminal windows:

```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

### Testing the API

```bash
# Get all posts
curl http://localhost:8005/api/posts

# Get single post
curl http://localhost:8005/api/posts/1

# Create a post
curl -X POST http://localhost:8005/api/posts \
  -H "Content-Type: application/json" \
  -d '{"title":"Test Post","content":"This is a test","author":"Developer"}'

# Health check
curl http://localhost:8005/health
```

---

## 📦 GitHub Repository

**Repository:** https://github.com/Mlutfi12/blog-app

---

## 📄 License

MIT

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

---

**Built with ❤️ using React + Express**
