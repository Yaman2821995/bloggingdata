import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { blogAPI } from '../services/api';

const BlogEditor = () => {
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    tags: '',
    status: 'draft',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    if (id) {
      setIsEditing(true);
      fetchBlogForEdit();
    }
  }, [id]);

  const fetchBlogForEdit = async () => {
    try {
      setLoading(true);
      const response = await blogAPI.getBlogById(id);
      
      if (response.success) {
        const blog = response.data.blog;
        setFormData({
          title: blog.title,
          content: blog.content,
          tags: blog.tags || '',
          status: blog.status,
        });
      } else {
        setError('Failed to load blog post for editing');
      }
    } catch (err) {
      setError('An error occurred while loading the blog post');
      console.error('Error fetching blog for edit:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    // Clear messages when user starts typing
    if (error) setError('');
    if (success) setSuccess('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.title.trim() || !formData.content.trim()) {
      setError('Title and content are required');
      return;
    }

    try {
      setLoading(true);
      setError('');
      
      let response;
      if (isEditing) {
        response = await blogAPI.updateBlog(id, formData);
      } else {
        response = await blogAPI.createBlog(formData);
      }
      
      if (response.success) {
        const actionText = isEditing ? 'updated' : 'created';
        setSuccess(`Blog post ${actionText} successfully!`);
        
        // Redirect to dashboard after a short delay
        setTimeout(() => {
          navigate('/dashboard');
        }, 1500);
      } else {
        setError(response.message || `Failed to ${isEditing ? 'update' : 'create'} blog post`);
      }
    } catch (err) {
      const errorMessage = err.response?.data?.message || 
                          err.response?.data?.errors?.[0]?.message ||
                          `An error occurred while ${isEditing ? 'updating' : 'creating'} the blog post`;
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveAsDraft = async () => {
    if (!formData.title.trim() || !formData.content.trim()) {
      setError('Title and content are required to save as draft');
      return;
    }

    const draftData = { ...formData, status: 'draft' };
    
    try {
      setLoading(true);
      setError('');
      
      let response;
      if (isEditing) {
        response = await blogAPI.updateBlog(id, draftData);
      } else {
        response = await blogAPI.createBlog(draftData);
      }
      
      if (response.success) {
        setSuccess('Blog post saved as draft!');
        setFormData({ ...formData, status: 'draft' });
        
        if (!isEditing) {
          // If it was a new blog, redirect to edit mode
          setTimeout(() => {
            navigate(`/edit/${response.data.blog.id}`);
          }, 1000);
        }
      } else {
        setError(response.message || 'Failed to save draft');
      }
    } catch (err) {
      const errorMessage = err.response?.data?.message || 
                          'An error occurred while saving the draft';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handlePublish = async () => {
    if (!formData.title.trim() || !formData.content.trim()) {
      setError('Title and content are required to publish');
      return;
    }

    const publishData = { ...formData, status: 'published' };
    
    try {
      setLoading(true);
      setError('');
      
      let response;
      if (isEditing) {
        response = await blogAPI.updateBlog(id, publishData);
      } else {
        response = await blogAPI.createBlog(publishData);
      }
      
      if (response.success) {
        setSuccess('Blog post published successfully!');
        
        // Redirect to the published blog post
        setTimeout(() => {
          navigate(`/blog/${response.data.blog.id}`);
        }, 1500);
      } else {
        setError(response.message || 'Failed to publish blog post');
      }
    } catch (err) {
      const errorMessage = err.response?.data?.message || 
                          'An error occurred while publishing the blog post';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  if (loading && isEditing && !formData.title) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        Loading blog post...
      </div>
    );
  }

  return (
    <div className="blog-editor">
      <div className="page-header">
        <h1 className="page-title">
          {isEditing ? 'Edit Blog Post' : 'Write New Blog Post'}
        </h1>
      </div>

      {error && (
        <div className="alert alert-error">
          {error}
        </div>
      )}

      {success && (
        <div className="alert alert-success">
          {success}
        </div>
      )}

      <div className="editor-content">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="title" className="form-label">
              Title *
            </label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="form-input"
              placeholder="Enter your blog post title..."
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="content" className="form-label">
              Content *
            </label>
            <textarea
              id="content"
              name="content"
              value={formData.content}
              onChange={handleChange}
              className="form-input form-textarea editor-textarea"
              placeholder="Write your blog post content here..."
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="tags" className="form-label">
              Tags (Optional)
            </label>
            <input
              type="text"
              id="tags"
              name="tags"
              value={formData.tags}
              onChange={handleChange}
              className="form-input"
              placeholder="Enter tags separated by commas (e.g., technology, web development, react)"
            />
            <small style={{ color: '#64748b', fontSize: '0.875rem' }}>
              Separate tags with commas. These help readers find your content.
            </small>
          </div>

          <div className="form-group">
            <label className="form-label">Current Status</label>
            <div style={{ 
              padding: '0.75rem', 
              backgroundColor: '#f8fafc', 
              borderRadius: '6px',
              fontSize: '0.875rem',
              color: '#475569'
            }}>
              {formData.status === 'draft' ? (
                <>📝 This post is currently a <strong>draft</strong> (not visible to others)</>
              ) : (
                <>🌟 This post is <strong>published</strong> (visible to everyone)</>
              )}
            </div>
          </div>

          <div className="blog-actions" style={{ marginTop: '2rem' }}>
            <button
              type="button"
              onClick={handleSaveAsDraft}
              className="btn btn-secondary"
              disabled={loading}
            >
              {loading ? 'Saving...' : 'Save as Draft'}
            </button>
            
            <button
              type="button"
              onClick={handlePublish}
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? 'Publishing...' : 'Publish'}
            </button>
            
            <button
              type="button"
              onClick={() => navigate('/dashboard')}
              className="btn btn-secondary"
              disabled={loading}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BlogEditor;