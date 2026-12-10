#  FloraDesk – Gestion Intelligente de Pépinière

##  Présentation du projet

**FloraDesk** est une application web de gestion de pépinière développée en JavaScript Vanilla.

Elle permet de gérer facilement un inventaire de plantes, de suivre les quantités disponibles, de surveiller les stocks critiques et de consulter les informations météorologiques d'une ville.

L'objectif est de remplacer la gestion traditionnelle sur papier par une solution numérique simple, pratique et efficace.

##  Fonctionnalités principales

- **Gestion des plantes (CRUD)**
  - Ajouter une nouvelle plante.
  - Afficher la liste des plantes.
  - Modifier les informations d'une plante.
  - Supprimer une plante.

- **Gestion du stock**
  - Afficher les quantités disponibles.
  - Identifier les plantes en stock critique.
  - Suivre les références disponibles.

- **Recherche et filtrage**
  - Rechercher une plante par son nom.
  - Filtrer les plantes par catégorie.
  - Trier les plantes par nom, prix et quantité.

- **Tableau de bord (KPI)**
  - Nombre total de références.
  - Quantité totale en stock.
  - Valeur financière totale du stock.

- **Météo en temps réel**
  - Rechercher une ville.
  - Afficher la température.
  - Afficher la vitesse du vent.
  - Afficher les précipitations.

## 🛠️ Technologies utilisées

- HTML5
- CSS3
- JavaScript Vanilla (ES6+)
- Tailwind CSS
- JSON Server
- Open-Meteo API

##  Structure du projet

```text
FloraDesk/
│
├── API/
│   ├── plantsAPI.js
│   └── weatherAPI.js
│
├── src/
│   ├── main.js
│   └── ui.js
│
├── db.json
├── index.html
├── package.json
└── README.md
```

##  Installation et lancement

### 1. Cloner le projet

```bash
git clone URL_DU_REPOSITORY
```

### 2. Accéder au dossier

```bash
cd FloraDesk
```

### 3. Installer les dépendances

```bash
npm install
```

### 4. Lancer JSON Server

```bash
npx json-server --watch db.json --port 3000
```

### 5. Lancer l'application

Ouvrir le fichier `index.html` avec Live Server.

##  API Météo

FloraDesk utilise **Open-Meteo API** pour récupérer les informations météorologiques.

Documentation : https://open-meteo.com/

##  Objectifs pédagogiques

Ce projet permet de mettre en pratique plusieurs concepts fondamentaux de JavaScript :

- Manipulation du DOM.
- Gestion des événements.
- Fonctions et modules JavaScript.
- Manipulation des tableaux et des objets.
- Méthodes `map()`, `filter()`, `find()`, `reduce()` et `sort()`.
- Utilisation de `fetch()`.
- Programmation asynchrone avec `async/await`.
- Gestion des erreurs avec `try/catch`.
- Opérations CRUD avec une API REST.

##  Auteur

Projet réalisé dans le cadre de la formation **YouCode – Safi**.

---

 Merci de visiter FloraDesk !
