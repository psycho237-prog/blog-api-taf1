# Blog API - TAF 1 (INF222)

Cette API est une solution pour la **PARTIE 2** du TAF 1 de l'UE INF222. Elle permet de gérer un blog simple avec des articles stockés dans une base de données SQLite.

## Technologies utilisées
- **Runtime** : Node.js (Express)
- **Base de données** : SQLite (via `sqlite3`)
- **Documentation** : Swagger (`swagger-jsdoc` & `swagger-ui-express`)
- **Logger** : Morgan
- **CORs** : Express CORS middleware

## Structure du projet
Conformément aux bonnes pratiques du développement backend, le projet est structuré comme suit :
- `src/index.js` : Point d'entrée de l'application.
- `src/config/db.js` : Configuration de la base de données et création des tables.
- `src/models/` : Définition des opérations sur les données (modèle Article).
- `src/controllers/` : Logique de traitement des requêtes.
- `src/routes/` : Définition des points de terminaison (endpoints) de l'API avec documentation Swagger.

## Installation et Lancement

1. **Cloner le projet** (ou copier les fichiers).
2. **Installer les dépendances** :
   ```bash
   npm install
   ```
3. **Lancer le serveur** en mode développement (avec nodemon) :
   ```bash
   npm run dev
   ```
   Ou en mode normal :
   ```bash
   npm start
   ```

Le serveur sera accessible sur [http://localhost:3000](http://localhost:3000).

## Documentation API (Swagger)
Une interface Swagger interactive est disponible pour tester les points de terminaison de l'API à l'adresse suivante :
[http://localhost:3000/api-docs](http://localhost:3000/api-docs)

## Endpoints de l'API

### Articles
- **POST `/api/articles`** : Créer un nouvel article.
  - *Champs requis* : `title`, `content`, `author`, `category`.
  - *Optionnel* : `tags`.
- **GET `/api/articles`** : Récupérer tous les articles.
  - *Filtres disponibles* : `category`, `date`.
  - *Exemple* : `/api/articles?category=Technologie`
- **GET `/api/articles/search`** : Rechercher des articles par texte.
  - *Paramètre requis* : `query`.
  - *Exemple* : `/api/articles/search?query=Javascript`
- **GET `/api/articles/:id`** : Récupérer un article spécifique par son ID.
- **PUT `/api/articles/:id`** : Modifier un article existant.
- **DELETE `/api/articles/:id`** : Supprimer un article.

## Codes de statut HTTP
L'API utilise les codes HTTP standards comme demandé dans les consignes :
- `200 OK` : Succès de la requête.
- `201 Created` : Création réussie d'une ressource.
- `400 Bad Request` : Erreur dans les données envoyées (ex: champ manquant).
- `404 Not Found` : Ressource non trouvée.
- `500 Internal Server Error` : Erreur interne du serveur.
