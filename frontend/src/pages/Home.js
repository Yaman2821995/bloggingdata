import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { blogAPI } from '../services/api';

const Home = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchPublicBlogs();
  }, []);

  const fetchPublicBlogs = async () => {
    try {
      setLoading(true);
      const response = await blogAPI.getPublicBlogs();
      
      if (response.success) {
        setBlogs(response.data.blogs);
      } else {
        setError('Failed to load blog posts');
      }
    } catch (err) {
      setError('An error occurred while fetching blog posts');
      console.error('Error fetching blogs:', err);
    } finally {
      setLoading(false);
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

  const truncateContent = (content, maxLength = 200) => {
    if (content.length <= maxLength) return content;
    return content.substring(0, maxLength) + '...';
  };

  const parseTags = (tagsString) => {
    if (!tagsString) return [];
    return tagsString.split(',').map(tag => tag.trim()).filter(tag => tag);
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        Loading blog posts...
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
          <h1 className="page-title">Latest Blog Posts</h1>
          <p style={{ color: '#64748b', marginTop: '0.5rem' }}>
            Discover stories, thinking, and expertise from writers on any topic.
          </p>
        </div>
      </div>

      {blogs.length === 0 ? (
        <div className="empty-state">
          <h3>No blog posts yet</h3>
          <p>Be the first to share your story!</p>
          <Link to="/register" className="btn btn-primary">
            Get Started
          </Link>
        </div>
      ) : (
        <div className="blog-list">
          {blogs.map((blog) => (
            <article key={blog.id} className="blog-card">
              <div className="blog-title">
                <Link to={`/blog/${blog.id}`}>
                  {blog.title}
                </Link>
              </div>
              
              <div className="blog-meta">
                By {blog.author_name} • {formatDate(blog.created_at)}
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
                <Link to={`/blog/${blog.id}`} className="btn btn-secondary btn-small">
                  Read More
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;