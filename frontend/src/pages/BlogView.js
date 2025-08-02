import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { blogAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const BlogView = () => {
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const { id } = useParams();
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchBlog();
  }, [id]);

  const fetchBlog = async () => {
    try {
      setLoading(true);
      const response = await blogAPI.getBlogById(id);
      
      if (response.success) {
        setBlog(response.data.blog);
      } else {
        setError('Blog post not found');
      }
    } catch (err) {
      if (err.response?.status === 404) {
        setError('Blog post not found');
      } else if (err.response?.status === 403) {
        setError('This is a private draft post. You need to be the author to view it.');
      } else {
        setError('An error occurred while loading the blog post');
      }
      console.error('Error fetching blog:', err);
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

  const parseTags = (tagsString) => {
    if (!tagsString) return [];
    return tagsString.split(',').map(tag => tag.trim()).filter(tag => tag);
  };

  const isAuthor = blog && user && blog.author_id === user.id;

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        Loading blog post...
      </div>
    );
  }

  if (error) {
    return (
      <div>
        <div className="alert alert-error">
          {error}
        </div>
        <div className="text-center mt-2">
          <Link to="/" className="btn btn-primary">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  if (!blog) {
    return (
      <div>
        <div className="alert alert-error">
          Blog post not found
        </div>
        <div className="text-center mt-2">
          <Link to="/" className="btn btn-primary">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <article style={{ maxWidth: '800px', margin: '0 auto' }}>
      {/* Header Actions */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        marginBottom: '2rem',
        paddingBottom: '1rem',
        borderBottom: '1px solid #e5e7eb'
      }}>
        <button 
          onClick={() => navigate(-1)}
          className="btn btn-secondary btn-small"
        >
          ← Back
        </button>
        
        {isAuthor && (
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <Link 
              to={`/edit/${blog.id}`}
              className="btn btn-primary btn-small"
            >
              Edit
            </Link>
            <Link 
              to="/dashboard"
              className="btn btn-secondary btn-small"
            >
              My Posts
            </Link>
          </div>
        )}
      </div>

      {/* Draft Notice */}
      {blog.status === 'draft' && (
        <div className="alert alert-info" style={{ marginBottom: '2rem' }}>
          📝 <strong>Draft Post</strong> - This post is not published and is only visible to you.
        </div>
      )}

      {/* Blog Content */}
      <div className="blog-card" style={{ padding: '2.5rem' }}>
        <header style={{ marginBottom: '2rem' }}>
          <h1 style={{ 
            fontSize: '2.5rem', 
            fontWeight: '700',
            lineHeight: '1.2',
            marginBottom: '1rem',
            color: '#1e293b'
          }}>
            {blog.title}
          </h1>
          
          <div className="blog-meta" style={{ 
            fontSize: '1rem',
            marginBottom: '1rem'
          }}>
            By <strong>{blog.author_name}</strong> • {formatDate(blog.created_at)}
            {blog.updated_at !== blog.created_at && (
              <span> • Updated {formatDate(blog.updated_at)}</span>
            )}
            {blog.status === 'published' && (
              <span className="blog-status status-published ml-2">
                Published
              </span>
            )}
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
        </header>

        <div style={{ 
          fontSize: '1.125rem',
          lineHeight: '1.7',
          color: '#374151',
          whiteSpace: 'pre-wrap'
        }}>
          {blog.content}
        </div>
      </div>

      {/* Footer Actions */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center',
        marginTop: '3rem',
        paddingTop: '2rem',
        borderTop: '1px solid #e5e7eb'
      }}>
        {blog.status === 'published' ? (
          <Link to="/" className="btn btn-primary">
            Read More Stories
          </Link>
        ) : isAuthenticated ? (
          <Link to="/dashboard" className="btn btn-primary">
            Back to My Posts
          </Link>
        ) : (
          <Link to="/" className="btn btn-primary">
            Back to Home
          </Link>
        )}
      </div>
    </article>
  );
};

export default BlogView;