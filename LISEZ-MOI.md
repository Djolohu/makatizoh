# 📖 GUIDE D'INSTALLATION — MA-KATIZÔH AFRILEX GLOBAL
## Pour débutants complets — Lisez ceci avant tout !

---

## 🧠 COMPRENDRE L'APPLICATION EN 2 MINUTES

Votre application a **2 parties** :

```
┌────────────────────────────────────────────────┐
│  FRONTEND (index.html)                         │
│  = Ce que vous voyez dans le navigateur        │
│  = Les écrans, boutons, formulaires            │
└──────────────────┬─────────────────────────────┘
                   │ parle avec (fetch)
┌──────────────────▼─────────────────────────────┐
│  BACKEND (server.js)                           │
│  = Le "cerveau" qui tourne dans le terminal    │
│  = Enregistre et lit les données              │
│  = Sauvegarde tout dans donnees.json          │
└──────────────────┬─────────────────────────────┘
                   │ lit et écrit
┌──────────────────▼─────────────────────────────┐
│  DONNÉES (donnees.json)                        │
│  = Votre "mini base de données"                │
│  = Un simple fichier texte avec vos données   │
└────────────────────────────────────────────────┘
```

---

## 📥 ÉTAPE 1 — INSTALLER NODE.JS

Node.js, c'est le logiciel qui permet de faire tourner le serveur.

### Comment l'installer ?

1. Allez sur ce site : **https://nodejs.org**
2. Cliquez sur le gros bouton vert **"LTS"** (la version stable)
3. Téléchargez le fichier selon votre ordinateur :
   - Windows → `.msi`
   - Mac → `.pkg`
4. Ouvrez le fichier téléchargé et suivez l'installation (cliquez "Suivant" à chaque étape)

### Vérifier que Node.js est bien installé :

Ouvrez un **terminal** (voir comment ci-dessous) et tapez :

```bash
node --version
```

Si vous voyez quelque chose comme `v20.x.x` → ✅ Node.js est installé !

---

## 💻 COMMENT OUVRIR UN TERMINAL ?

- **Windows** : Appuyez sur `Windows + R`, tapez `cmd`, appuyez sur Entrée
- **Mac** : Appuyez sur `Cmd + Espace`, tapez `Terminal`, appuyez sur Entrée
- **Linux** : Cherchez "Terminal" dans vos applications

---

## 📁 ÉTAPE 2 — METTRE LES FICHIERS AU BON ENDROIT

Créez un dossier appelé `makatizoh` sur votre Bureau (ou où vous voulez).

Mettez ces 3 fichiers dedans :
- `index.html`
- `server.js`
- `package.json`

---

## 📦 ÉTAPE 3 — INSTALLER LES OUTILS DU SERVEUR

Dans votre terminal, **allez dans votre dossier** :

```bash
# Sur Windows :
cd Bureau\makatizoh

# Sur Mac/Linux :
cd ~/Bureau/makatizoh
```

Puis installez les outils nécessaires :

```bash
npm install
```

Vous verrez plein de texte défiler. C'est normal ! Attendez que ça se termine.
Un dossier `node_modules` sera créé automatiquement. Ne le touchez pas.

---

## 🚀 ÉTAPE 4 — DÉMARRER LE SERVEUR

Dans le terminal, tapez :

```bash
node server.js
```

Vous devriez voir :

```
🌍 ================================================
⚖️  MA-KATIZÔH AFRILEX GLOBAL - Serveur démarré !
🌍 ================================================
✅ Le serveur tourne sur : http://localhost:3000
📂 Données stockées dans : donnees.json
🔴 Pour arrêter le serveur : appuyer sur Ctrl+C
```

✅ **Le serveur est maintenant allumé !** Ne fermez pas ce terminal.

---

## 🌐 ÉTAPE 5 — OUVRIR L'APPLICATION

**Méthode 1 (recommandée)** : Ouvrez votre navigateur et allez sur :
```
http://localhost:3000
```

**Méthode 2** : Double-cliquez sur le fichier `index.html`
> ⚠️ Avec cette méthode, les données ne seront pas sauvegardées (le serveur ne sera pas connecté)

---

## 🧪 TESTER L'APPLICATION

### Compte de test déjà créé :
- **Email** : `jean@example.com`
- **Mot de passe** : `password123`

### Ce que vous pouvez tester :
1. ✅ Page d'accueil avec animation
2. ✅ Choisir un profil (Membre, Expert, etc.)
3. ✅ Choisir une langue
4. ✅ Créer un nouveau compte
5. ✅ Se connecter avec le compte de test
6. ✅ Voir le tableau de bord avec statistiques
7. ✅ Naviguer dans la bibliothèque juridique
8. ✅ Voir les experts disponibles
9. ✅ Voir et créer des dossiers
10. ✅ Envoyer une alerte SOS
11. ✅ Voir son profil

---

## 🔴 COMMENT ARRÊTER LE SERVEUR

Dans le terminal où le serveur tourne, appuyez sur :
```
Ctrl + C
```

---

## 🗂️ STRUCTURE DES FICHIERS

```
makatizoh/
├── index.html       ← L'interface (ce que l'utilisateur voit)
├── server.js        ← Le serveur backend (Node.js + Express)
├── package.json     ← La liste des outils nécessaires
├── donnees.json     ← Créé automatiquement au premier lancement
└── node_modules/    ← Créé par "npm install" (ne pas toucher)
```

---

## ❓ PROBLÈMES FRÉQUENTS ET SOLUTIONS

### ❌ "node n'est pas reconnu"
→ Node.js n'est pas installé. Reprenez l'Étape 1.

### ❌ "Cannot find module 'express'"
→ Vous n'avez pas fait `npm install`. Reprenez l'Étape 3.

### ❌ "Address already in use" (port 3000 occupé)
→ Arrêtez d'abord l'ancien serveur avec `Ctrl+C`, puis relancez.

### ❌ "Serveur non accessible" dans l'application
→ Le terminal avec `node server.js` est peut-être fermé. Relancez-le.

### ❌ Je veux changer le port (ex: 4000)
→ Dans `server.js`, ligne `const PORT = 3000;`, changez `3000` par `4000`.
→ Dans `index.html`, changez `http://localhost:3000` par `http://localhost:4000`.

---

## 📊 LES ROUTES DE L'API (pour les curieux)

Vous pouvez tester ces adresses dans votre navigateur ou avec un outil comme Postman :

| Méthode | Adresse | Rôle |
|---------|---------|------|
| POST | /login | Se connecter |
| POST | /inscription | Créer un compte |
| GET | /dashboard/1 | Dashboard de l'utilisateur n°1 |
| GET | /experts | Liste des experts |
| GET | /dossiers/1 | Dossiers de l'utilisateur n°1 |
| POST | /dossiers | Créer un dossier |
| GET | /consultations/1 | Consultations de l'utilisateur n°1 |
| POST | /consultations | Créer une consultation |
| POST | /alertes | Envoyer une alerte SOS |
| GET | /lois | Liste des pays et textes de loi |

---

## 🛠️ MODIFIER L'APPLICATION

### Changer les couleurs :
Dans `index.html`, cherchez `:root {` et modifiez les valeurs comme :
```css
--bleu-btn: #4c4ce0;   /* ← changez cette valeur pour changer la couleur des boutons */
--or: #f5a623;          /* ← couleur or du logo */
```

### Ajouter un expert :
Dans `donnees.json`, dans la section `"experts"`, ajoutez :
```json
{
  "id": 5,
  "nom": "Maître Votre Nom",
  "domaine": "Droit civil",
  "pays": "Côte d'Ivoire",
  "note": 4.5,
  "disponible": true
}
```

### Ajouter un pays à la bibliothèque :
Dans `donnees.json`, dans la section `"lois"`, ajoutez :
```json
{ "pays": "Cameroun", "nbTextes": 250, "drapeau": "🇨🇲" }
```

---

## 🎉 FÉLICITATIONS !

Vous avez maintenant une application web complète et fonctionnelle !
Si vous avez des questions, relisez ce guide étape par étape.

**Bon courage dans votre aventure juridique avec MA-KATIZÔH AFRILEX GLOBAL !** ⚖️
