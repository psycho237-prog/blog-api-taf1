const db = require('../config/db');

const Article = {
    getAll: (filters, callback) => {
        let query = 'SELECT * FROM articles WHERE 1=1';
        let params = [];
        if (filters.category) {
            query += ' AND category = ?';
            params.push(filters.category);
        }
        if (filters.author) {
            query += ' AND author LIKE ?';
            params.push(`%${filters.author}%`);
        }
        if (filters.date) {
            query += ' AND date LIKE ?';
            params.push(`${filters.date}%`);
        }
        db.all(query, params, callback);
    },

    getById: (id, callback) => {
        db.get('SELECT * FROM articles WHERE id = ?', [id], callback);
    },

    create: (data, callback) => {
        const { title, content, author, category, tags } = data;
        db.run(
            'INSERT INTO articles (title, content, author, category, tags) VALUES (?, ?, ?, ?, ?)',
            [title, content, author, category, tags],
            function (err) {
                callback(err, this ? this.lastID : null);
            }
        );
    },

    update: (id, data, callback) => {
        const { title, content, author, category, tags } = data;
        db.run(
            'UPDATE articles SET title = ?, content = ?, author = ?, category = ?, tags = ? WHERE id = ?',
            [title, content, author, category, tags, id],
            function (err) {
                callback(err, this ? this.changes : 0);
            }
        );
    },

    delete: (id, callback) => {
        db.run('DELETE FROM articles WHERE id = ?', [id], function (err) {
            callback(err, this ? this.changes : 0);
        });
    },

    search: (text, callback) => {
        const query = 'SELECT * FROM articles WHERE title LIKE ? OR content LIKE ?';
        const param = `%${text}%`;
        db.all(query, [param, param], callback);
    }
};

module.exports = Article;
