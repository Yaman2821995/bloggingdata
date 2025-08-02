import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { blogAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleteLoading, setDeleteLoading] = useState(null);

  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchUserBlogs();
  }, []);

  const fetchUserBlogs = async () => {
    try {
      setLoading(true);
      const response = await blogAPI.getUserBlogs();
      
      if (response.success) {
        setBlogs(response.data.blogs);
      } else {
        setError('Failed to load your blog posts');
      }
    } catch (err) {
      setError('An error occurred while fetching your blog posts');
      console.error('Error fetching user blogs:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (blogId, blogTitle) => {
    if (!window.confirm(`Are you sure you want to delete "${blogTitle}"? This action cannot be undone.`)) {
      return;
    }

    try {
      setDeleteLoading(blogId);
      const response = await blogAPI.deleteBlog(blogId);
      
      if (response.success) {
        setBlogs(blogs.filter(blog => blog.id !== blogId));
      } else {
        alert('Failed to delete blog post');
      }
    } catch (err) {
      alert('An error occurred while deleting the blog post');
      console.error('Error deleting blog:', err);
    } finally {
      setDeleteLoading(null);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const truncateContent = (content, maxLength = 150) => {
    if (content.length <= maxLength) return content;
    return content.substring(0, maxLength) + '...';
  };

  const parseTags = (tagsString) => {
    if (!tagsString) return [];
    return tagsString.split(',').map(tag => tag.trim()).filter(tag => tag);
  };

  const draftBlogs = blogs.filter(blog => blog.status === 'draft');
  const publishedBlogs = blogs.filter(blog => blog.status === 'published');

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        Loading your blog posts...
      </div>
    );
  }

  if (error) {
    return (
      <div className="alert alert-error">
        {error}
      </div>
    );
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">My Blog Posts</h1>
          <p style={{ color: '#64748b', marginTop: '0.5rem' }}>
            Welcome back, {user?.name}! Manage your blog posts here.
          </p>
        </div>
        <Link to="/write" className="btn btn-primary">
          Write New Post
        </Link>
      </div>

      {blogs.length === 0 ? (
        <div className="empty-state">
          <h3>You haven't written any blog posts yet</h3>
          <p>Start sharing your thoughts and ideas with the world!</p>
          <Link to="/write" className="btn btn-primary">
            Write Your First Post
          </Link>
        </div>
      ) : (
        <div>
          {/* Drafts Section */}
          {draftBlogs.length > 0 && (
            <div style={{ marginBottom: '3rem' }}>
              <h2 style={{ 
                fontSize: '1.5rem', 
                fontWeight: '600', 
                marginBottom: '1.5rem',
                color: '#1e293b'
              }}>
                Drafts ({draftBlogs.length})
              </h2>
              <div className="blog-list">
                {draftBlogs.map((blog) => (
                  <article key={blog.id} className="blog-card">
                    <div className="blog-title">
                      <Link to={`/blog/${blog.id}`}>
                        {blog.title}
                      </Link>
                      <span className="blog-status status-draft ml-2">
                        Draft
                      </span>
                    </div>
                    
                    <div className="blog-meta">
                      Created {formatDate(blog.created_at)}
                      {blog.updated_at !== blog.created_at && (
                        <> • Updated {formatDate(blog.updated_at)}</>
                      )}
                    </div>
                    
                    <div className="blog-content-preview">
                      {truncateContent(blog.content)}
                    </div>
                    
                    {parseTags(blog.tags).length > 0 && (
                      <div className="blog-tags">
                        {parseTags(blog.tags).map((tag, index) => (
                          <span key={index} className="blog-tag">
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                    
                    <div className="blog-actions">
                      <Link 
                        to={`/edit/${blog.id}`} 
                        className="btn btn-primary btn-small"
                      >
                        Edit
                      </Link>
                      <Link 
                        to={`/blog/${blog.id}`} 
                        className="btn btn-secondary btn-small"
                      >
                        Preview
                      </Link>
                      <button
                        onClick={() => handleDelete(blog.id, blog.title)}
                        className="btn btn-danger btn-small"
                        disabled={deleteLoading === blog.id}
                      >
                        {deleteLoading === blog.id ? 'Deleting...' : 'Delete'}
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* Published Section */}
          {publishedBlogs.length > 0 && (
            <div>
              <h2 style={{ 
                fontSize: '1.5rem', 
                fontWeight: '600', 
                marginBottom: '1.5rem',
                color: '#1e293b'
              }}>
                Published ({publishedBlogs.length})
              </h2>
              <div className="blog-list">
                {publishedBlogs.map((blog) => (
                  <article key={blog.id} className="blog-card">
                    <div className="blog-title">
                      <Link to={`/blog/${blog.id}`}>
                        {blog.title}
                      </Link>
                      <span className="blog-status status-published ml-2">
                        Published
                      </span>
                    </div>
                    
                    <div className="blog-meta">
                      Published {formatDate(blog.created_at)}
                      {blog.updated_at !== blog.created_at && (
                        <> • Updated {formatDate(blog.updated_at)}</>
                      )}
                    </div>
                    
                    <div className="blog-content-preview">
                      {truncateContent(blog.content)}
                    </div>
                    
                    {parseTags(blog.tags).length > 0 && (
                      <div className="blog-tags">
                        {parseTags(blog.tags).map((tag, index) => (
                          <span key={index} className="blog-tag">
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                    
                    <div className="blog-actions">
                      <Link 
                        to={`/edit/${blog.id}`} 
                        className="btn btn-primary btn-small"
                      >
                        Edit
                      </Link>
                      <Link 
                        to={`/blog/${blog.id}`} 
                        className="btn btn-secondary btn-small"
                      >
                        View
                      </Link>
                      <button
                        onClick={() => handleDelete(blog.id, blog.title)}
                        className="btn btn-danger btn-small"
                        disabled={deleteLoading === blog.id}
                      >
                        {deleteLoading === blog.id ? 'Deleting...' : 'Delete'}
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Dashboard;