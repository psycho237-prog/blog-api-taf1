# RAPPORT DE TRAVAUX À FAIRE (TAF 1)
## UE : INF222 – EC1 (Développement Backend) : Programmation Web

**Nom :** ONANA GREGOIRE LEGRAND  
**Matricule :** 24G2060  
**Filière :** Informatique  
**Date :** 23 Mars 2026  

---

## SOMMAIRE
1. [INTRODUCTION](#1-introduction)
2. [PARTIE 1 : UTILISATION DE LA PLATEFORME CLEEROUTE](#2-partie-1--utilisation-de-la-plateforme-cleeroute)
3. [PARTIE 2 : APPLICATION PRATIQUE - API BLOG BACKEND](#3-partie-2--application-pratique---api-blog-backend)
4. [PARTIE 3 : ANALYSE CRITIQUE DE CLEEROUTE](#4-partie-3--analyse-critique-de-cleeroute)
5. [CONCLUSION](#5-conclusion)

---

## 1. INTRODUCTION <a name="1-introduction"></a>
L'objectif de ce travail est de structurer l'apprentissage du développement web backend à l'aide de l'outil d'IA **CleeRoute**, tout en développant une expertise technique via la création d'une API de blog. Ce projet permet également d'exercer un esprit critique sur les outils d'apprentissage modernes.

---

## 2. PARTIE 1 : UTILISATION DE LA PLATEFORME CLEEROUTE <a name="2-partie-1--utilisation-de-la-plateforme-cleeroute"></a>

### Étape 1 : Création du compte et validation
La première étape a consisté à créer un compte utilisateur sur CleeRoute et à valider l'adresse email (gregoirelegrand14@gmail.com).
*   **Action :** Inscription et clic sur le lien de confirmation reçu par mail.
*   **Capture d'écran :** ![Validation Email](file:///home/psycho/Documents/devoir/cleeroute/Screenshot_20260323_104856.png)
*   **Notes :** Le processus est standard mais la réception de l'email est parfois lente.

### Étape 2 : Définition de l'objectif d'apprentissage
Une fois connecté, j'ai défini mon objectif principal : apprendre le développement d'API avec Node.js et SQLite.
*   **Action :** Recherche du terme "Node.js and sqlite" dans la barre de recherche.
*   **Capture d'écran :** ![Définition de l'objectif](file:///home/psycho/Documents/devoir/cleeroute/Screenshot_20260323_105857.png)

### Étape 3 & 4 : Paramétrage et Génération du parcours
CleeRoute a proposé un parcours structuré nommé "Node.js, SQLite, API Development".
*   **Action :** Sélection du parcours et génération du plan d'étude par l'IA.
*   **Capture d'écran :** ![Génération du parcours](file:///home/psycho/Documents/devoir/cleeroute/Screenshot_20260323_110206.png)

### Étape 5 & 6 : Suivi des modules et Prise de notes
Le parcours se divise en plusieurs modules. J'ai commencé par l'introduction à SQLite3 et son intégration dans Node.js.
*   **Action :** Lecture du contenu généré et visionnage des ressources suggérées.
*   **Capture d'écran :** ![Suivi des modules](file:///home/psycho/Documents/devoir/cleeroute/Screenshot_20260323_110342.png)

### Étape 7 : Interaction avec l'assistant
J'ai utilisé l'assistant de chat pour poser des questions spécifiques sur le fonctionnement asynchrone de SQLite dans Node.js.
*   **Action :** Discussion interactive avec l'IA.
*   **Capture d'écran :** ![Assistant Chat](file:///home/psycho/Documents/devoir/cleeroute/Screenshot_20260323_110418.png)

### Étape 8 : Évaluation via le Quiz
Pour valider les acquis, j'ai participé au quiz proposé en fin de module.
*   **Action :** Réponse aux questions à choix multiples.
*   **Capture d'écran :** ![Quiz](file:///home/psycho/Documents/devoir/cleeroute/Screenshot_20260323_111248.png)

---

## 3. PARTIE 2 : APPLICATION PRATIQUE - API BLOG BACKEND <a name="3-partie-2--application-pratique---api-blog-backend"></a>

En m'appuyant sur les connaissances acquises sur CleeRoute, j'ai développé une API Backend complète pour la gestion d'un blog.

### Spécifications Techniques
*   **Langage :** JavaScript (Node.js)
*   **Framework :** Express.js
*   **Base de données :** SQLite3
*   **Documentation :** Swagger (OpenAPI 3.0)

### Fonctionnalités implémentées
1.  **CRUD complet des articles :** Création, Lecture (Liste et Détail), Mise à jour et Suppression.
2.  **Filtrage avancé :** Possibilité de filtrer les articles par catégorie, auteur ou date.
3.  **Recherche :** Un endpoint dédié à la recherche textuelle dans le titre et le contenu.
4.  **Validation :** Sécurité des données via un middleware de validation des entrées.
5.  **Interface Web :** Une page d'accueil moderne (`src/public/index.html`) pour tester l'API visuellement.

### Documentation de l'API (Swagger)
L'API est documentée de manière interactive via Swagger, accessible sur `/api-docs`.
*   **Endpoint GET /api/articles :** Liste tous les articles.
*   **Endpoint POST /api/articles :** Crée un nouvel article.

---

## 4. PARTIE 3 : ANALYSE CRITIQUE DE CLEEROUTE <a name="4-partie-3--analyse-critique-de-cleeroute"></a>

Malgré l'utilité évidente de la plateforme, plusieurs points d'amélioration ont été identifiés au cours de l'utilisation.

### Points Forts
*   **Personnalisation :** La capacité de générer un parcours spécifique à partir d'un simple prompt est impressionnante.
*   **Assistant Intelligent :** Le chat permet de lever les ambiguïtés immédiatement sans quitter la plateforme.

### Points Faibles & Suggestions d'Amélioration
1.  **Interface Utilisateur (UI/UX) :** L'interface manque de fluidité et paraît inutilement compliquée pour un nouvel utilisateur. Elle n'est pas très "user-friendly".
    *   *Suggestion :* Simplifier le dashboard et réduire les étapes pour accéder au contenu.
2.  **Limitation du Quota :** Le quota gratuit est extrêmement limité (limité à 3 éléments/conversations), ce qui freine l'apprentissage approfondi.
    *   *Suggestion :* Augmenter le quota pour les comptes étudiants ou proposer une version d'essai plus longue.
3.  **Navigation dans le Quiz :** La navigation lors du passage du quiz est laborieuse. Il est difficile de remonter pour voir les questions précédentes ou les dernières questions validées.
    *   *Suggestion :* Ajouter un panneau de navigation latéral pour les questions du quiz.

---

## 5. CONCLUSION <a name="5-conclusion"></a>
Le TAF 1 a été une expérience enrichissante, combinant l'usage d'outils d'IA pour structurer l'apprentissage et la mise en pratique immédiate via le développement backend. CleeRoute est un compagnon prometteur, à condition d'améliorer son ergonomie et d'alléger ses restrictions de quota pour les étudiants.

---
**Livrable :** [Dépôt GitHub du Projet](https://github.com/psycho237-prog/blog-api-taf1)
