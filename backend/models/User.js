const bcrypt = require('bcryptjs');
const database = require('../database/connection');

class User {
    constructor(id, email, password, name, created_at, updated_at) {
        this.id = id;
        this.email = email;
        this.password = password;
        this.name = name;
        this.created_at = created_at;
        this.updated_at = updated_at;
    }

    // Create a new user
    static async create(userData) {
        const { email, password, name } = userData;
        const hashedPassword = await bcrypt.hash(password, 12);
        
        return new Promise((resolve, reject) => {
            const db = database.getDatabase();
            const query = `
                INSERT INTO users (email, password, name)
                VALUES (?, ?, ?)
            `;
            
            db.run(query, [email, hashedPassword, name], function(err) {
                if (err) {
                    reject(err);
                } else {
                    resolve(new User(this.lastID, email, null, name, new Date(), new Date()));
                }
            });
        });
    }

    // Find user by email
    static async findByEmail(email) {
        return new Promise((resolve, reject) => {
            const db = database.getDatabase();
            const query = 'SELECT * FROM users WHERE email = ?';
            
            db.get(query, [email], (err, row) => {
                if (err) {
                    reject(err);
                } else if (row) {
                    resolve(new User(
                        row.id,
                        row.email,
                        row.password,
                        row.name,
                        row.created_at,
                        row.updated_at
                    ));
                } else {
                    resolve(null);
                }
            });
        });
    }

    // Find user by ID
    static async findById(id) {
        return new Promise((resolve, reject) => {
            const db = database.getDatabase();
            const query = 'SELECT id, email, name, created_at, updated_at FROM users WHERE id = ?';
            
            db.get(query, [id], (err, row) => {
                if (err) {
                    reject(err);
                } else if (row) {
                    resolve(new User(
                        row.id,
                        row.email,
                        null, // Don't return password
                        row.name,
                        row.created_at,
                        row.updated_at
                    ));
                } else {
                    resolve(null);
                }
            });
        });
    }

    // Verify password
    async verifyPassword(candidatePassword) {
        return await bcrypt.compare(candidatePassword, this.password);
    }

    // Convert to JSON (exclude password)
    toJSON() {
        return {
            id: this.id,
            email: this.email,
            name: this.name,
            created_at: this.created_at,
            updated_at: this.updated_at
        };
    }
}

module.exports = User;