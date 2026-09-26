# 🚌 NavetteSN — Guide de déploiement complet

Système de réservation de navettes universitaires, 100% gratuit sur Netlify.

---

## 📁 Structure du projet

```
navette/
├── index.html          → Page d'accueil
├── reservation.html    → Formulaire inscription (Étape 1)
├── depart.html         → Choix lieu de départ (Étape 2)
├── paiement.html       → Paiement Wave + QR code (Étape 3)
├── confirmation.html   → Reçu de réservation
├── netlify.toml        → Config Netlify
├── assets/
│   └── css/style.css   → Styles globaux
└── admin/
    ├── login.html      → Connexion admin
    └── dashboard.html  → Tableau de bord
```

---

## 🚀 Déploiement sur Netlify (gratuit)

### Étape 1 — Créer un compte Netlify
1. Aller sur https://netlify.com
2. S'inscrire avec GitHub, GitLab ou email

### Étape 2 — Déployer le projet
**Option A — Glisser-déposer (le plus simple) :**
1. Compressez le dossier `navette/` en ZIP
2. Allez sur https://app.netlify.com
3. Faites glisser le ZIP dans la zone "Deploy manually"
4. Votre site est en ligne ! (ex: `random-name.netlify.app`)

**Option B — Via GitHub (recommandé pour les mises à jour) :**
1. Créez un repo GitHub et poussez le code
2. Dans Netlify : "New site from Git" → GitHub → Sélectionnez le repo
3. Build command : laisser vide
4. Publish directory : `.`
5. Deploy!

### Étape 3 — Configurer un nom de domaine personnalisé (optionnel)
Dans Netlify → Domain settings → Add custom domain
Ex: `navetteugb.sn`

---

## 🗄️ Stockage des réservations (Netlify Database)

Les réservations sont enregistrées dans une base Postgres gérée par Netlify (Netlify Database), via une fonction
serverless (`netlify/functions/reservations.mts`) exposée sur `/api/reservations`.

- Le formulaire de paiement (`paiement.html`) enregistre chaque réservation via un `POST /api/reservations`.
- Le tableau de bord admin (`admin/dashboard.html`) charge les réservations réelles via `GET /api/reservations`
  et peut confirmer/annuler une réservation via `PATCH /api/reservations/:id`.
- Le schéma des tables est défini dans `db/schema.ts` (Drizzle ORM). Pour toute modification de schéma, régénérez
  une migration avec `npx drizzle-kit generate --name <description>`.

---

## 💳 Configurer le paiement Wave

Dans le fichier `paiement.html`, modifiez la ligne :

```javascript
const WAVE_NUMBER = '78 000 00 00'; // ← Remplacez par votre vrai numéro Wave
```

Remplacez par le numéro Wave de votre organisation (ex: `77 123 45 67`).

**Pour un vrai lien de paiement Wave :**
- Connectez-vous à votre compte Wave Business
- Obtenez votre lien de paiement Wave
- Remplacez le `waveLink` dans `paiement.html`

---

## 🔐 Changer le mot de passe admin

Dans `admin/login.html`, modifiez :

```javascript
if (u === 'admin' && p === 'navette2025') {
```

Changez `admin` et `navette2025` par vos identifiants.

**⚠️ IMPORTANT :** Cette authentification est côté client (JavaScript).
Pour une vraie sécurité, utilisez **Netlify Identity** (gratuit jusqu'à 1000 utilisateurs).

---

---

## 🎨 Personnalisation

### Changer le nom/tarif
- Recherchez `NavetteSN` dans tous les fichiers et remplacez
- Le tarif `2500` est dans `paiement.html` → `const TARIF = 2500`

### Ajouter des lieux de départ
Dans `depart.html`, copiez-collez un bloc `.lieu-card` et modifiez la valeur.

### Modifier les couleurs
Dans `assets/css/style.css`, modifiez les variables CSS :
```css
--primary: #E8521A;   /* Orange principal */
--accent: #FFB627;    /* Jaune accent */
```

---

## ✅ Checklist avant mise en production

- [ ] Remplacer le numéro Wave dans `paiement.html`
- [ ] Changer le mot de passe admin dans `admin/login.html`
- [ ] Tester le parcours complet : accueil → inscription → départ → paiement → confirmation
- [ ] Vérifier que les réservations apparaissent bien dans le dashboard admin (Netlify Database)
- [ ] Optionnel : configurer un vrai nom de domaine

---

## 💡 Technologies utilisées (toutes gratuites)

| Outil | Usage | Gratuit |
|-------|-------|---------|
| **Netlify** | Hébergement statique + fonctions | ✅ Oui |
| **Netlify Database** | Stockage des réservations (Postgres) | ✅ Oui |
| **QRCode.js** | Génération QR code Wave | ✅ Open source |
| **Google Fonts** | Typographies Syne + DM Sans | ✅ Oui |
| HTML/CSS/JS pur | Frontend | ✅ Toujours |

---

Fait avec ❤️ pour les étudiants de Saint-Louis 🇸🇳
