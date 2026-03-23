const Article = require('../models/articleModel');

exports.createArticle = (req, res) => {
    const { title, content, author, category, tags } = req.body;

    if (!title || !author || !content) {
        return res.status(400).json({ error: 'Title, author, and content are required' });
    }

    Article.create({ title, content, author, category, tags }, (err, lastID) => {
        if (err) {
            return res.status(500).json({ error: 'Database error', details: err.message });
        }
        res.status(201).json({ message: 'Article created successfully', id: lastID });
    });
};

exports.getAllArticles = (req, res) => {
    const filters = {
        category: req.query.category,
        author: req.query.author,
        date: req.query.date,
    };

    Article.getAll(filters, (err, articles) => {
        if (err) {
            return res.status(500).json({ error: 'Database error', details: err.message });
        }
        res.status(200).json(articles);
    });
};

exports.getArticleById = (req, res) => {
    const { id } = req.params;

    Article.getById(id, (err, article) => {
        if (err) {
            return res.status(500).json({ error: 'Database error', details: err.message });
        }
        if (!article) {
            return res.status(404).json({ error: 'Article not found' });
        }
        res.status(200).json(article);
    });
};

exports.updateArticle = (req, res) => {
    const { id } = req.params;
    const { title, content, author, category, tags } = req.body;

    Article.update(id, { title, content, author, category, tags }, (err, changes) => {
        if (err) {
            return res.status(500).json({ error: 'Database error', details: err.message });
        }
        if (changes === 0) {
            return res.status(404).json({ error: 'Article not found or no changes made' });
        }
        res.status(200).json({ message: 'Article updated successfully' });
    });
};

exports.deleteArticle = (req, res) => {
    const { id } = req.params;

    Article.delete(id, (err, changes) => {
        if (err) {
            return res.status(500).json({ error: 'Database error', details: err.message });
        }
        if (changes === 0) {
            return res.status(404).json({ error: 'Article not found' });
        }
        res.status(200).json({ message: 'Article deleted successfully' });
    });
};

exports.searchArticles = (req, res) => {
    const { query } = req.query;

    if (!query) {
        return res.status(400).json({ error: 'Search query is required' });
    }

    Article.search(query, (err, articles) => {
        if (err) {
            return res.status(500).json({ error: 'Database error', details: err.message });
        }
        res.status(200).json(articles);
    });
};
