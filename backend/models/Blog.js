const database = require('../database/connection');

class Blog {
    constructor(id, title, content, tags, status, author_id, created_at, updated_at, author_name) {
        this.id = id;
        this.title = title;
        this.content = content;
        this.tags = tags;
        this.status = status;
        this.author_id = author_id;
        this.created_at = created_at;
        this.updated_at = updated_at;
        this.author_name = author_name;
    }

    // Create a new blog post
    static async create(blogData) {
        const { title, content, tags, status = 'draft', author_id } = blogData;
        
        return new Promise((resolve, reject) => {
            const db = database.getDatabase();
            const query = `
                INSERT INTO blogs (title, content, tags, status, author_id)
                VALUES (?, ?, ?, ?, ?)
            `;
            
            db.run(query, [title, content, tags, status, author_id], function(err) {
                if (err) {
                    reject(err);
                } else {
                    // Fetch the created blog with author info
                    Blog.findById(this.lastID)
                        .then(resolve)
                        .catch(reject);
                }
            });
        });
    }

    // Find blog by ID with author info
    static async findById(id) {
        return new Promise((resolve, reject) => {
            const db = database.getDatabase();
            const query = `
                SELECT b.*, u.name as author_name 
                FROM blogs b 
                JOIN users u ON b.author_id = u.id 
                WHERE b.id = ?
            `;
            
            db.get(query, [id], (err, row) => {
                if (err) {
                    reject(err);
                } else if (row) {
                    resolve(new Blog(
                        row.id,
                        row.title,
                        row.content,
                        row.tags,
                        row.status,
                        row.author_id,
                        row.created_at,
                        row.updated_at,
                        row.author_name
                    ));
                } else {
                    resolve(null);
                }
            });
        });
    }

    // Get all published blogs (public)
    static async findAllPublished() {
        return new Promise((resolve, reject) => {
            const db = database.getDatabase();
            const query = `
                SELECT b.*, u.name as author_name 
                FROM blogs b 
                JOIN users u ON b.author_id = u.id 
                WHERE b.status = 'published' 
                ORDER BY b.created_at DESC
            `;
            
            db.all(query, [], (err, rows) => {
                if (err) {
                    reject(err);
                } else {
                    const blogs = rows.map(row => new Blog(
                        row.id,
                        row.title,
                        row.content,
                        row.tags,
                        row.status,
                        row.author_id,
                        row.created_at,
                        row.updated_at,
                        row.author_name
                    ));
                    resolve(blogs);
                }
            });
        });
    }

    // Get all blogs by a specific user
    static async findByAuthor(author_id) {
        return new Promise((resolve, reject) => {
            const db = database.getDatabase();
            const query = `
                SELECT b.*, u.name as author_name 
                FROM blogs b 
                JOIN users u ON b.author_id = u.id 
                WHERE b.author_id = ? 
                ORDER BY b.created_at DESC
            `;
            
            db.all(query, [author_id], (err, rows) => {
                if (err) {
                    reject(err);
                } else {
                    const blogs = rows.map(row => new Blog(
                        row.id,
                        row.title,
                        row.content,
                        row.tags,
                        row.status,
                        row.author_id,
                        row.created_at,
                        row.updated_at,
                        row.author_name
                    ));
                    resolve(blogs);
                }
            });
        });
    }

    // Update a blog post
    static async update(id, blogData, author_id) {
        const { title, content, tags, status } = blogData;
        
        return new Promise((resolve, reject) => {
            const db = database.getDatabase();
            const query = `
                UPDATE blogs 
                SET title = ?, content = ?, tags = ?, status = ?, updated_at = CURRENT_TIMESTAMP
                WHERE id = ? AND author_id = ?
            `;
            
            db.run(query, [title, content, tags, status, id, author_id], function(err) {
                if (err) {
                    reject(err);
                } else if (this.changes === 0) {
                    resolve(null); // No rows updated (blog not found or not owned by user)
                } else {
                    // Fetch the updated blog
                    Blog.findById(id)
                        .then(resolve)
                        .catch(reject);
                }
            });
        });
    }

    // Delete a blog post
    static async delete(id, author_id) {
        return new Promise((resolve, reject) => {
            const db = database.getDatabase();
            const query = 'DELETE FROM blogs WHERE id = ? AND author_id = ?';
            
            db.run(query, [id, author_id], function(err) {
                if (err) {
                    reject(err);
                } else {
                    resolve(this.changes > 0); // Returns true if a row was deleted
                }
            });
        });
    }

    // Convert to JSON
    toJSON() {
        return {
            id: this.id,
            title: this.title,
            content: this.content,
            tags: this.tags,
            status: this.status,
            author_id: this.author_id,
            author_name: this.author_name,
            created_at: this.created_at,
            updated_at: this.updated_at
        };
    }
}

module.exports = Blog;