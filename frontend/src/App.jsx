import { useState } from 'react'
import { Routes, Route, Link, useNavigate, useParams } from 'react-router-dom'

// Sample initial posts
const initialPosts = [
  {
    id: 1,
    title: 'Welcome to My Blog',
    excerpt: 'This is the first post on our new blog platform. Stay tuned for more content!',
    content: 'This is the first post on our new blog platform. We\'re excited to share our thoughts, ideas, and experiences with you. Stay tuned for more content coming soon!',
    author: 'Admin',
    date: '2026-03-09',
    category: 'Announcement'
  },
  {
    id: 2,
    title: 'Getting Started with React',
    excerpt: 'Learn the basics of React and build your first component.',
    content: 'React is a powerful JavaScript library for building user interfaces. In this post, we\'ll cover the fundamentals including components, props, state, and hooks. Let\'s dive in!',
    author: 'Admin',
    date: '2026-03-08',
    category: 'Tutorial'
  },
  {
    id: 3,
    title: 'The Future of Web Development',
    excerpt: 'Exploring emerging trends and technologies in web development.',
    content: 'The web development landscape is constantly evolving. From AI-powered tools to new frameworks, there\'s always something new to learn. Let\'s explore what\'s coming next.',
    author: 'Admin',
    date: '2026-03-07',
    category: 'Technology'
  }
]

// Homepage - Blog Posts List
function Home({ posts }) {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <header className="mb-12 text-center">
        <h1 className="text-5xl font-bold text-gray-800 mb-4">My Blog</h1>
        <p className="text-xl text-gray-600">Thoughts, ideas, and stories</p>
      </header>

      <div className="space-y-6">
        {posts.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No posts yet. Be the first to write one!</p>
          </div>
        ) : (
          posts.map(post => (
            <article
              key={post.id}
              className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow overflow-hidden"
            >
              <Link to={`/post/${post.id}`} className="block p-6">
                <div className="flex items-center gap-3 mb-3">
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 text-sm font-medium rounded-full">
                    {post.category}
                  </span>
                  <span className="text-gray-400 text-sm">{post.date}</span>
                </div>
                <h2 className="text-2xl font-bold text-gray-800 mb-2 hover:text-blue-600 transition-colors">
                  {post.title}
                </h2>
                <p className="text-gray-600 mb-4">{post.excerpt}</p>
                <div className="flex items-center justify-between">
                  <span className="text-gray-500 text-sm">By {post.author}</span>
                  <span className="text-blue-600 font-medium hover:underline">Read more →</span>
                </div>
              </Link>
            </article>
          ))
        )}
      </div>
    </div>
  )
}

// Individual Post View
function PostView({ posts }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const post = posts.find(p => p.id === parseInt(id))

  if (!post) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8 text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">Post Not Found</h1>
        <button
          onClick={() => navigate('/')}
          className="text-blue-600 hover:underline"
        >
          ← Back to Home
        </button>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <button
        onClick={() => navigate('/')}
        className="text-blue-600 hover:underline mb-6"
      >
        ← Back to Home
      </button>

      <article className="bg-white rounded-2xl shadow-md overflow-hidden">
        <div className="p-8">
          <div className="flex items-center gap-3 mb-4">
            <span className="px-3 py-1 bg-blue-100 text-blue-700 text-sm font-medium rounded-full">
              {post.category}
            </span>
            <span className="text-gray-400 text-sm">{post.date}</span>
          </div>

          <h1 className="text-4xl font-bold text-gray-800 mb-6">{post.title}</h1>

          <div className="flex items-center gap-3 mb-8 pb-8 border-b">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold">{post.author[0]}</span>
            </div>
            <div>
              <p className="font-medium text-gray-800">{post.author}</p>
              <p className="text-gray-500 text-sm">Author</p>
            </div>
          </div>

          <div className="prose prose-lg max-w-none">
            <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
              {post.content}
            </p>
          </div>
        </div>
      </article>
    </div>
  )
}

// Create Post Form
function CreatePost({ onCreatePost }) {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    title: '',
    excerpt: '',
    content: '',
    author: '',
    category: 'General'
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.title.trim() || !formData.content.trim() || !formData.author.trim()) {
      alert('Please fill in all required fields')
      return
    }

    onCreatePost({
      ...formData,
      id: Date.now(),
      date: new Date().toISOString().split('T')[0]
    })

    navigate('/')
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <button
        onClick={() => navigate('/')}
        className="text-blue-600 hover:underline mb-6"
      >
        ← Back to Home
      </button>

      <div className="bg-white rounded-2xl shadow-md p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Create New Post</h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Title *
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter post title..."
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Author *
            </label>
            <input
              type="text"
              name="author"
              value={formData.author}
              onChange={handleChange}
              placeholder="Your name..."
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Category
            </label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
            >
              <option value="General">General</option>
              <option value="Technology">Technology</option>
              <option value="Tutorial">Tutorial</option>
              <option value="Personal">Personal</option>
              <option value="Announcement">Announcement</option>
            </select>
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Excerpt *
            </label>
            <textarea
              name="excerpt"
              value={formData.excerpt}
              onChange={handleChange}
              placeholder="Brief summary of your post..."
              rows={3}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors resize-none"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Content *
            </label>
            <textarea
              name="content"
              value={formData.content}
              onChange={handleChange}
              placeholder="Write your post content..."
              rows={12}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors resize-none"
              required
            />
          </div>

          <div className="flex gap-4 pt-4">
            <button
              type="submit"
              className="px-8 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              Publish Post
            </button>
            <button
              type="button"
              onClick={() => navigate('/')}
              className="px-8 py-3 bg-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-300 transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

// Main App Component
function App() {
  const [posts, setPosts] = useState(initialPosts)

  const createPost = (newPost) => {
    setPosts([newPost, ...posts])
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/" className="text-2xl font-bold text-gray-800 hover:text-blue-600 transition-colors">
            📝 My Blog
          </Link>
          <Link
            to="/create"
            className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
          >
            + New Post
          </Link>
        </div>
      </nav>

      {/* Main Content */}
      <main>
        <Routes>
          <Route path="/" element={<Home posts={posts} />} />
          <Route path="/post/:id" element={<PostView posts={posts} />} />
          <Route path="/create" element={<CreatePost onCreatePost={createPost} />} />
        </Routes>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t mt-12">
        <div className="max-w-4xl mx-auto px-4 py-6 text-center text-gray-500">
          <p>© 2026 My Blog. Built with React + TailwindCSS</p>
        </div>
      </footer>
    </div>
  )
}

export default App
