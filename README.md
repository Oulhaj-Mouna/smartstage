# SmartStage – Gestion des offres de stage

> Application web Full Stack pour la gestion des offres de stage, développée dans le cadre du module M117 – Architecture Web pour IA.


**Étudiante**     : Oulhaj Mouna                    
**Établissement** : EST Béni Mellal                 
**Formation**     : Bachelor 2IADS                  
**Module**        : M117 – Architecture Web pour IA 


## Sommaire

1. [Présentation du projet](#1-présentation-du-projet)
2. [Technologies utilisées](#2-technologies-utilisées)
3. [Fonctionnalités](#3-fonctionnalités)
4. [Architecture du projet](#4-architecture-du-projet)
5. [Prérequis](#5-prérequis)
6. [Installation et lancement](#6-installation-et-lancement)
7. [API REST](#7-api-rest)
8. [Modèle de données Prisma](#8-modèle-de-données-prisma)
9. [Captures d'écran](#9-captures-décran)
10. [Tests et vérifications](#10-tests-et-vérifications)
11. [Sécurité et fichiers ignorés](#11-sécurité-et-fichiers-ignorés)
12. [Publication sur GitHub](#12-publication-sur-github)
13. [Préparation à la démonstration](#13-préparation-à-la-démonstration)
14. [Conclusion](#14-conclusion)

---

## 1. Présentation du projet

SmartStage est une application web permettant de consulter et de gérer des offres de stage.

Elle utilise une architecture Full Stack qui sépare le frontend et le backend. Les données sont stockées dans une base MySQL et manipulées à travers une API REST développée avec NestJS et Prisma.

## 2. Technologies utilisées

| Partie                  | Technologie             |
|-------------------------|-------------------------|
| Frontend                | React                   |
| Outil frontend          | Vite                    |
| Style                   | Tailwind CSS v4         |
| Backend                 | NestJS 11               |
| Langage                 | TypeScript / JavaScript |
| ORM                     | Prisma 6                |
| Base de données         | MySQL                   |
| Gestionnaire de paquets | pnpm 10                 |
| Environnement           | Node.js 22 LTS          |

## 3. Fonctionnalités

L'application permet de :

- Afficher la liste des offres de stage.
- Rechercher une offre par son titre.
- Filtrer les offres par ville et réinitialiser les filtres.
- Consulter les détails d'une offre.
- Ajouter une nouvelle offre.
- Modifier une offre existante.
- Supprimer une offre avec confirmation.
- Afficher des messages d'erreur en cas de problème (serveur indisponible, identifiant inexistant).

L'interface est responsive et communique avec le backend à travers des requêtes HTTP.

## 4. Architecture du projet

### 4.1. Flux de l'application

```text
Utilisateur
    |
    v
React + Vite + Tailwind CSS
    |
    | Requêtes HTTP (API REST, réponses JSON)
    v
NestJS Controller
    |
    v
NestJS Service
    |
    v
Prisma ORM
    |
    v
Base de données MySQL
```

<p align="center">
  <img src="docs/architecture.png" alt="Architecture SmartStage" width="450">
</p>

### 4.2. Organisation des dossiers

Le projet est composé de deux applications indépendantes :

```text
SmartStage/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── data/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── package.json
│   └── vite.config.js
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── seed.ts
│   ├── src/
│   ├── .env.example
│   ├── package.json
│   └── tsconfig.json
├── docs/
│   └── screenshots/
├── .gitignore
├── package.json
└── README.md
```

## 5. Prérequis

Avant de commencer, installer :

- Node.js 22 LTS
- pnpm 10
- MySQL ou XAMPP
- Git
- Visual Studio Code (recommandé)
- Un navigateur web moderne

Vérifier les versions :

```bash
node -v
pnpm -v
```

## 6. Installation et lancement

Les étapes sont à suivre dans cet ordre : base de données, backend, puis frontend.

### 6.1. Base de données

1. Démarrer **Apache** et **MySQL** depuis XAMPP (ou démarrer votre serveur MySQL).
2. Ouvrir phpMyAdmin : `http://localhost/phpmyadmin`.
3. Créer une base de données **vide** nommée `smartstage` (encodage conseillé : `utf8mb4_unicode_ci`).

Aucune table n'est créée manuellement : la table `stages` est générée automatiquement à partir du modèle Prisma (voir section 6.2).

**Vérification dans phpMyAdmin**

Structure de la table `stages`, créée automatiquement par Prisma :

<img src="docs/screenshots/13-phpmyadmin-structure.png" width="500">


### 6.2. Backend (NestJS + Prisma)

Ouvrir un terminal à la racine du projet :

```bash
cd backend
pnpm install
```

Créer le fichier `.env` à partir du modèle `.env.example` (sous PowerShell) :

```powershell
Copy-Item .env.example .env
```

Configurer la connexion dans `backend/.env` :

```env
DATABASE_URL="mysql://root:@localhost:3306/smartstage"
PORT=3000
FRONTEND_URL=http://localhost:5173
```

Adapter les informations de connexion selon la configuration de votre serveur MySQL.

> **Important :** ne jamais publier le fichier `.env` sur GitHub.

**Synchroniser le modèle Prisma avec MySQL et générer le client :**

```bash
pnpm exec prisma db push
pnpm exec prisma generate
```

**Insérer les données initiales :**

```bash
pnpm prisma:seed
```

Le script `seed.ts` ajoute cinq offres de démonstration uniquement lorsque la table est vide. Si elle contient déjà des offres, aucune donnée supplémentaire n'est ajoutée.

**Lancer le backend :**

```bash
pnpm start:dev
```

L'API est accessible à l'adresse : http://localhost:3000

### 6.3. Frontend (React + Vite)

Ouvrir un **deuxième terminal** à la racine du projet :

```bash
cd frontend
pnpm install
```

Créer le fichier `.env` à partir de `.env.example` :

```powershell
Copy-Item .env.example .env
```

Configuration locale par défaut :

```env
VITE_API_URL=http://localhost:3000
```

Lancer le frontend :

```bash
pnpm dev
```

L'application est accessible à l'adresse : http://localhost:5173

> **Remarque :** les deux serveurs (backend et frontend) doivent rester démarrés dans deux terminaux différents.

## 7. API REST

### 7.1. Routes disponibles

| Méthode | Route                  | Description                    | Capture                                           |
|---------|------------------------|--------------------------------|---------------------------------------------------|
| GET     | `/stages`              | Récupérer toutes les offres    | <img src="docs/get-stages.png" width="250">       |
| GET     | `/stages/:id`          | Récupérer une offre par son ID | <img src="docs/get-stages-id.png" width="250">    |
| GET     | `/stages/ville/:ville` | Filtrer les offres par ville   | <img src="docs/get-stages-ville.png" width="250"> |
| POST    | `/stages`              | Ajouter une offre              | <img src="docs/post-stages.png" width="250">      |
| PATCH   | `/stages/:id`          | Modifier une offre             | <img src="docs/patch-stages-id.png" width="250">  |
| DELETE  | `/stages/:id`          | Supprimer une offre            | <img src="docs/delete-stages-id.png" width="250"> |

### 7.2. Exemple de données JSON

Corps de la requête pour ajouter une offre (`POST /stages`). Pour une modification (`PATCH /stages/:id`), seuls les champs à changer sont nécessaires.

```json
{
  "titre": "Développeur React",
  "entreprise": "Atlas Digital",
  "ville": "Rabat",
  "domaine": "Développement web",
  "duree": "3 mois",
  "description": "Participation au développement d'une application web."
}
```

### 7.3. Réponses et codes HTTP

| Code | Signification                                                    |
|------|------------------------------------------------------------------|
| 200  | Succès (consultation, modification, suppression)                 |
| 201  | Offre créée                                                      |
| 400  | Données invalides ou identifiant non numérique                   |
| 404  | Offre inexistante                                                |

Exemple d'erreur 404 (offre inexistante) :

<img src="docs/get-stages-404.png" width="400">

## 8. Modèle de données Prisma

Le modèle principal est `Stage`, défini dans `backend/prisma/schema.prisma`. Il est associé à la table MySQL `stages`.

| Champ       | Type   | Description                                  |
|-------------|--------|----------------------------------------------|
| id          | Int    | Identifiant unique auto-incrémenté           |
| titre       | String | Titre de l'offre (150 caractères maximum)    |
| entreprise  | String | Nom de l'entreprise (100 caractères maximum) |
| ville       | String | Ville (100 caractères maximum)               |
| domaine     | String | Domaine du stage (100 caractères maximum)    |
| duree       | String | Durée du stage (50 caractères maximum)       |
| description | String | Description du stage (texte long)            |

Tous les champs sont obligatoires. La structure de la base est synchronisée avec la commande `prisma db push`.

## 9. Captures d'écran

Captures de l'application en fonctionnement :

| Fonctionnalité              | Capture                                                                  |
|-----------------------------|--------------------------------------------------------------------------|
| Page principale             | <img src="docs/screenshots/01-accueil.png" width="350">                  |
| Liste des offres            | <img src="docs/screenshots/02-liste-offres.png" width="350">             |
| Filtre par ville            | <img src="docs/screenshots/03-filtre-ville.png" width="350">             |
| Recherche par titre         | <img src="docs/screenshots/04-recherche-titre.png" width="350">          |
| Aucun résultat              | <img src="docs/screenshots/05-aucun-resultat.png" width="350">           |
| Formulaire d'ajout          | <img src="docs/screenshots/06-formulaire-ajout.png" width="350">         |
| Liste après ajout           | <img src="docs/screenshots/07-apres-ajout.png" width="350">              |
| Détails d'une offre         | <img src="docs/screenshots/08-details-offre.png" width="350">            |
| Modification d'une offre    | <img src="docs/screenshots/11-formulaire-modification.png" width="350">  |
| Confirmation de suppression | <img src="docs/screenshots/09-confirmation-suppression.png" width="350"> |
| Liste après suppression     | <img src="docs/screenshots/10-apres-suppression.png" width="350">        |

## 10. Tests et vérifications

### 10.1. Tests de l'API (Postman)

- GET : affichage de la liste des stages.
- GET par ID : consultation d'une offre.
- GET par ville : filtrage des offres.
- POST : ajout d'une offre.
- PATCH : modification d'une offre.
- DELETE : suppression d'une offre.
- GET après suppression : vérification de la réponse 404.

Les modifications ont été vérifiées dans phpMyAdmin après chaque opération.

### 10.2. Tests depuis l'interface React

- Chargement, recherche, filtre par ville et réinitialisation.
- Consultation des détails d'une offre.
- Ajout, modification et suppression (avec confirmation).
- Persistance des données après actualisation de la page.
- Gestion d'un identifiant inexistant et d'un serveur indisponible.

### 10.3. Vérification de la compilation

```bash
cd backend
pnpm build
```

```bash
cd frontend
pnpm build
```

Les deux commandes de compilation ont été exécutées avec succès sous Node.js 22 LTS.

## 11. Sécurité et fichiers ignorés

Le fichier `.gitignore` exclut :

- `node_modules/`
- `dist/`
- `.env`
- les fichiers temporaires et les logs

Les fichiers `.env.example` servent de modèles de configuration, sans informations confidentielles. Ne jamais publier de mot de passe ou de données de connexion sur GitHub.

## 12. Publication sur GitHub

Créer un dépôt GitHub nommé `smartstage`, puis, depuis le dossier racine du projet :

```bash
git init
git add .
git status
git commit -m "Initialisation du projet SmartStage"
git branch -M main
git remote add origin https://github.com/VOTRE-PSEUDO/smartstage.git
git push -u origin main
```

Remplacer `VOTRE-PSEUDO` par votre nom d'utilisateur GitHub.

Avant le premier push, vérifier avec `git status` que `.env`, `node_modules/` et `dist/` ne sont pas suivis par Git.

## 13. Préparation à la démonstration

Fichiers principaux à connaître :

| Fichier                                  | Rôle                                                         |
|------------------------------------------|--------------------------------------------------------------|
| `frontend/src/App.jsx`                   | État principal de l'application et interactions              |
| `frontend/src/services/stageService.js`  | Centralisation des appels HTTP vers l'API                    |
| `frontend/src/components/`               | Composants de l'interface utilisateur                        |
| `backend/src/stages/stages.controller.ts`| Réception des requêtes HTTP et définition des routes         |
| `backend/src/stages/stages.service.ts`   | Logique métier et opérations CRUD                            |
| `backend/src/prisma/`                    | Service et module Prisma (connexion à la base)               |
| `backend/prisma/schema.prisma`           | Définition du modèle de données                              |
| `backend/prisma/seed.ts`                 | Insertion des données de démonstration                       |

L'architecture sépare les responsabilités entre l'interface utilisateur, l'API, la logique métier et la base de données.

## 14. Conclusion

SmartStage est une application Full Stack permettant la gestion des offres de stage à travers une interface React et une API REST NestJS connectée à MySQL avec Prisma.

Ce projet met en pratique les concepts d'architecture web, de communication frontend/backend, de gestion des données et d'opérations CRUD étudiés dans le module M117.

**Projet réalisé dans le cadre du module M117 – Architecture Web pour IA, EST Béni Mellal.**#   t e s t  
 