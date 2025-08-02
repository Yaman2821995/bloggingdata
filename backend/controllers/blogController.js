const Blog = require('../models/Blog');

// Create a new blog post
const createBlog = async (req, res) => {
    try {
        const { title, content, tags, status = 'draft' } = req.body;
        const author_id = req.user.id;

        const blog = await Blog.create({
            title,
            content,
            tags,
            status,
            author_id
        });

        res.status(201).json({
            success: true,
            message: 'Blog post created successfully',
            data: { blog: blog.toJSON() }
        });

    } catch (error) {
        console.error('Create blog error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error while creating blog post'
        });
    }
};

// Get all published blogs (public endpoint)
const getPublicBlogs = async (req, res) => {
    try {
        const blogs = await Blog.findAllPublished();

        res.json({
            success: true,
            data: {
                blogs: blogs.map(blog => blog.toJSON()),
                count: blogs.length
            }
        });

    } catch (error) {
        console.error('Get public blogs error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error while fetching blog posts'
        });
    }
};

// Get a specific blog by ID
const getBlogById = async (req, res) => {
    try {
        const { id } = req.params;
        const blog = await Blog.findById(id);

        if (!blog) {
            return res.status(404).json({
                success: false,
                message: 'Blog post not found'
            });
        }

        // If blog is draft, only allow the author to view it
        if (blog.status === 'draft' && (!req.user || req.user.id !== blog.author_id)) {
            return res.status(403).json({
                success: false,
                message: 'Access denied - this is a draft post'
            });
        }

        res.json({
            success: true,
            data: { blog: blog.toJSON() }
        });

    } catch (error) {
        console.error('Get blog by ID error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error while fetching blog post'
        });
    }
};

// Get current user's blogs
const getUserBlogs = async (req, res) => {
    try {
        const author_id = req.user.id;
        const blogs = await Blog.findByAuthor(author_id);

        res.json({
            success: true,
            data: {
                blogs: blogs.map(blog => blog.toJSON()),
                count: blogs.length
            }
        });

    } catch (error) {
        console.error('Get user blogs error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error while fetching your blog posts'
        });
    }
};

// Update a blog post
const updateBlog = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, content, tags, status } = req.body;
        const author_id = req.user.id;

        const updatedBlog = await Blog.update(id, {
            title,
            content,
            tags,
            status
        }, author_id);

        if (!updatedBlog) {
            return res.status(404).json({
                success: false,
                message: 'Blog post not found or you do not have permission to edit it'
            });
        }

        res.json({
            success: true,
            message: 'Blog post updated successfully',
            data: { blog: updatedBlog.toJSON() }
        });

    } catch (error) {
        console.error('Update blog error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error while updating blog post'
        });
    }
};

// Delete a blog post
const deleteBlog = async (req, res) => {
    try {
        const { id } = req.params;
        const author_id = req.user.id;

        const deleted = await Blog.delete(id, author_id);

        if (!deleted) {
            return res.status(404).json({
                success: false,
                message: 'Blog post not found or you do not have permission to delete it'
            });
        }

        res.json({
            success: true,
            message: 'Blog post deleted successfully'
        });

    } catch (error) {
        console.error('Delete blog error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error while deleting blog post'
        });
    }
};

module.exports = {
    createBlog,
    getPublicBlogs,
    getBlogById,
    getUserBlogs,
    updateBlog,
    deleteBlog
};