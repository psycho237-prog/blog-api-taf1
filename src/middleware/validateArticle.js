/**
 * Middleware de validation pour les articles
 */

// Validates required fields when creating an article
exports.validateCreate = (req, res, next) => {
    const { title, content, author, category } = req.body;
    const errors = [];

    if (!title || title.trim() === '') {
        errors.push('Le champ "title" (titre) est obligatoire.');
    } else if (title.trim().length < 3) {
        errors.push('Le titre doit contenir au moins 3 caractères.');
    }

    if (!author || author.trim() === '') {
        errors.push('Le champ "author" (auteur) est obligatoire.');
    }

    if (!content || content.trim() === '') {
        errors.push('Le champ "content" (contenu) est obligatoire.');
    } else if (content.trim().length < 10) {
        errors.push('Le contenu doit contenir au moins 10 caractères.');
    }

    if (!category || category.trim() === '') {
        errors.push('Le champ "category" (catégorie) est obligatoire.');
    }

    if (errors.length > 0) {
        return res.status(400).json({
            error: 'Validation échouée',
            details: errors,
        });
    }

    next();
};

// Validates fields when updating an article (partial update allowed)
exports.validateUpdate = (req, res, next) => {
    const { title, content, author, category } = req.body;
    const errors = [];

    if (title !== undefined) {
        if (title.trim() === '') {
            errors.push('Le titre ne peut pas être vide.');
        } else if (title.trim().length < 3) {
            errors.push('Le titre doit contenir au moins 3 caractères.');
        }
    }

    if (content !== undefined && content.trim().length < 10) {
        errors.push('Le contenu doit contenir au moins 10 caractères.');
    }

    if (author !== undefined && author.trim() === '') {
        errors.push("L'auteur ne peut pas être vide.");
    }

    if (category !== undefined && category.trim() === '') {
        errors.push('La catégorie ne peut pas être vide.');
    }

    // At least one field must be present for an update
    if (!title && !content && !author && !category && !req.body.tags) {
        errors.push('Au moins un champ doit être fourni pour la mise à jour.');
    }

    if (errors.length > 0) {
        return res.status(400).json({
            error: 'Validation échouée',
            details: errors,
        });
    }

    next();
};

// Validates that :id param is a positive integer
exports.validateId = (req, res, next) => {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id) || id <= 0) {
        return res.status(400).json({
            error: 'Validation échouée',
            details: ['Le paramètre "id" doit être un entier positif valide.'],
        });
    }
    req.params.id = id;
    next();
};
