// ============================================================
// SERVER.JS - Le "cerveau" de l'application MA-KATIZÔH
// Il tourne en arrière-plan et gère toutes les données
// ============================================================

// On importe les outils dont on a besoin
const express = require('express');  // Express = outil pour créer un serveur web
const fs = require('fs');            // fs = outil pour lire/écrire des fichiers
const path = require('path');        // path = outil pour gérer les chemins de fichiers
const cors = require('cors');        // cors = permet au navigateur de parler au serveur

// On crée notre application serveur
const app = express();
const PORT = 3000; // Le numéro de "porte" sur lequel notre serveur écoute

// ---- CONFIGURATION DE BASE ----
app.use(cors());                         // Autoriser les requêtes du navigateur
app.use(express.json());                 // Comprendre le format JSON
app.use(express.static('.'));            // Servir les fichiers HTML/CSS/JS

// ---- FICHIER DE DONNÉES ----
// Toutes nos données sont stockées dans ce fichier JSON
const DATA_FILE = 'donnees.json';

// Fonction pour LIRE les données depuis le fichier
function lireDonnees() {
  if (!fs.existsSync(DATA_FILE)) {
    // Si le fichier n'existe pas encore, on retourne des données vides
    return { utilisateurs: [], consultations: [], dossiers: [], experts: [], alertes: [] };
  }
  const contenu = fs.readFileSync(DATA_FILE, 'utf8');
  return JSON.parse(contenu);
}

// Fonction pour ÉCRIRE les données dans le fichier
function ecrireDonnees(donnees) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(donnees, null, 2), 'utf8');
}

// ---- INITIALISATION DES DONNÉES DE DÉMO ----
// Si le fichier n'existe pas, on crée des données d'exemple
if (!fs.existsSync(DATA_FILE)) {
  const donneesInitiales = {
    utilisateurs: [
      {
        id: 1,
        nom: "Kouassi Jean",
        email: "jean@example.com",
        motdepasse: "password123",
        telephone: "+225 07 00 00 00",
        profil: "Membre",
        niveau: "Gold",
        points: 2560,
        membreDepuis: "Mars 2024",
        avatar: null
      }
    ],
    consultations: [
      {
        id: 1,
        userId: 1,
        type: "Droit du travail",
        titre: "Consultation sur le droit du travail",
        statut: "Réponse reçue",
        date: "2024-05-23",
        expert: "Maître A. Diop",
        description: "Question sur le licenciement abusif"
      }
    ],
    dossiers: [
      {
        id: "D2024-1258",
        userId: 1,
        titre: "Litige foncier - Terrain familial",
        statut: "En cours",
        dateOuverture: "2024-05-10",
        avocat: "Maître C. Yao",
        domaine: "Droit foncier",
        documents: [
          { nom: "Plainte_initiale.pdf", date: "2024-05-23" },
          { nom: "Pieces_jointes.zip", date: "2024-05-23" }
        ],
        etapes: ["Ouverture", "Analyse", "En cours", "Résolution"]
      }
    ],
    experts: [
      {
        id: 1,
        nom: "Maître A. Diop",
        domaine: "Droit du travail",
        pays: "Sénégal",
        note: 4.8,
        disponible: true,
        avatar: null
      },
      {
        id: 2,
        nom: "Maître C. Yao",
        domaine: "Droit foncier",
        pays: "Côte d'Ivoire",
        note: 4.7,
        disponible: true,
        avatar: null
      },
      {
        id: 3,
        nom: "Maître B. Mensah",
        domaine: "Droit des affaires",
        pays: "Ghana",
        note: 4.6,
        disponible: true,
        avatar: null
      },
      {
        id: 4,
        nom: "Maître N. Kamau",
        domaine: "Droit de la famille",
        pays: "Kenya",
        note: 4.9,
        disponible: false,
        avatar: null
      }
    ],
    alertes: [
      {
        id: 1,
        userId: 1,
        type: "Licenciement abusif",
        description: "Mon employeur m'a licencié sans raison valable",
        statut: "En traitement",
        date: "2024-05-20"
      }
    ],
    lois: [
      { pays: "Côte d'Ivoire", nbTextes: 186, drapeau: "🇨🇮" },
      { pays: "Sénégal", nbTextes: 142, drapeau: "🇸🇳" },
      { pays: "Ghana", nbTextes: 128, drapeau: "🇬🇭" },
      { pays: "France", nbTextes: 3560, drapeau: "🇫🇷" },
      { pays: "Zimbabwe", nbTextes: 98, drapeau: "🇿🇼" },
      { pays: "États-Unis", nbTextes: 8245, drapeau: "🇺🇸" }
    ]
  };
  ecrireDonnees(donneesInitiales);
  console.log('✅ Fichier de données créé avec des données d\'exemple !');
}

// ============================================================
// LES ROUTES - Ce sont les "adresses" que le frontend appelle
// ============================================================

// ---- CONNEXION ----
// POST /login → vérifier email + mot de passe
app.post('/login', (req, res) => {
  const { email, motdepasse } = req.body;
  const donnees = lireDonnees();
  
  const utilisateur = donnees.utilisateurs.find(
    u => u.email === email && u.motdepasse === motdepasse
  );
  
  if (utilisateur) {
    // On ne renvoie PAS le mot de passe pour la sécurité
    const { motdepasse: _, ...userSansMotDePasse } = utilisateur;
    res.json({ succes: true, utilisateur: userSansMotDePasse });
  } else {
    res.status(401).json({ succes: false, message: 'Email ou mot de passe incorrect' });
  }
});

// ---- INSCRIPTION ----
// POST /inscription → créer un nouveau compte
app.post('/inscription', (req, res) => {
  const { nom, email, telephone, motdepasse, profil } = req.body;
  const donnees = lireDonnees();
  
  // Vérifier si l'email existe déjà
  const emailExiste = donnees.utilisateurs.find(u => u.email === email);
  if (emailExiste) {
    return res.status(400).json({ succes: false, message: 'Cet email est déjà utilisé' });
  }
  
  // Créer le nouvel utilisateur
  const nouvelUtilisateur = {
    id: donnees.utilisateurs.length + 1,
    nom, email, telephone, motdepasse,
    profil: profil || 'Membre',
    niveau: 'Bronze',
    points: 0,
    membreDepuis: new Date().toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' }),
    avatar: null
  };
  
  donnees.utilisateurs.push(nouvelUtilisateur);
  ecrireDonnees(donnees);
  
  const { motdepasse: _, ...userSansMotDePasse } = nouvelUtilisateur;
  res.json({ succes: true, utilisateur: userSansMotDePasse });
});

// ---- RÉCUPÉRER LES DONNÉES DU TABLEAU DE BORD ----
// GET /dashboard/:userId → toutes les infos du dashboard
app.get('/dashboard/:userId', (req, res) => {
  const userId = parseInt(req.params.userId);
  const donnees = lireDonnees();
  
  const utilisateur = donnees.utilisateurs.find(u => u.id === userId);
  if (!utilisateur) return res.status(404).json({ message: 'Utilisateur non trouvé' });
  
  const mesConsultations = donnees.consultations.filter(c => c.userId === userId);
  const mesDossiers = donnees.dossiers.filter(d => d.userId === userId);
  
  res.json({
    utilisateur: { ...utilisateur, motdepasse: undefined },
    stats: {
      consultations: mesConsultations.length,
      dossiers: mesDossiers.length,
      points: utilisateur.points,
      niveau: utilisateur.niveau
    },
    dernieresActivites: [
      ...mesConsultations.map(c => ({ ...c, typeActivite: 'consultation' })),
      ...mesDossiers.map(d => ({ ...d, typeActivite: 'dossier' }))
    ].slice(0, 5)
  });
});

// ---- EXPERTS ----
// GET /experts → liste de tous les experts
app.get('/experts', (req, res) => {
  const donnees = lireDonnees();
  res.json(donnees.experts);
});

// ---- DOSSIERS ----
// GET /dossiers/:userId → dossiers d'un utilisateur
app.get('/dossiers/:userId', (req, res) => {
  const userId = parseInt(req.params.userId);
  const donnees = lireDonnees();
  const mesDossiers = donnees.dossiers.filter(d => d.userId === userId);
  res.json(mesDossiers);
});

// POST /dossiers → créer un nouveau dossier
app.post('/dossiers', (req, res) => {
  const donnees = lireDonnees();
  const nouveauDossier = {
    id: `D${new Date().getFullYear()}-${Math.floor(Math.random() * 9000) + 1000}`,
    ...req.body,
    dateOuverture: new Date().toISOString().split('T')[0],
    statut: 'En cours',
    documents: [],
    etapes: ["Ouverture", "Analyse", "En cours", "Résolution"]
  };
  donnees.dossiers.push(nouveauDossier);
  ecrireDonnees(donnees);
  res.json({ succes: true, dossier: nouveauDossier });
});

// ---- CONSULTATIONS ----
// GET /consultations/:userId → consultations d'un utilisateur
app.get('/consultations/:userId', (req, res) => {
  const userId = parseInt(req.params.userId);
  const donnees = lireDonnees();
  const mesConsultations = donnees.consultations.filter(c => c.userId === userId);
  res.json(mesConsultations);
});

// POST /consultations → créer une consultation
app.post('/consultations', (req, res) => {
  const donnees = lireDonnees();
  const nouvelleConsultation = {
    id: donnees.consultations.length + 1,
    ...req.body,
    statut: 'En attente',
    date: new Date().toISOString().split('T')[0]
  };
  donnees.consultations.push(nouvelleConsultation);
  ecrireDonnees(donnees);
  res.json({ succes: true, consultation: nouvelleConsultation });
});

// ---- ALERTES JURIDIQUES ----
// POST /alertes → envoyer une alerte SOS
app.post('/alertes', (req, res) => {
  const donnees = lireDonnees();
  const nouvelleAlerte = {
    id: donnees.alertes.length + 1,
    ...req.body,
    statut: 'En traitement',
    date: new Date().toISOString().split('T')[0]
  };
  donnees.alertes.push(nouvelleAlerte);
  ecrireDonnees(donnees);
  res.json({ succes: true, alerte: nouvelleAlerte });
});

// GET /alertes/:userId → alertes d'un utilisateur
app.get('/alertes/:userId', (req, res) => {
  const userId = parseInt(req.params.userId);
  const donnees = lireDonnees();
  const mesAlertes = donnees.alertes.filter(a => a.userId === userId);
  res.json(mesAlertes);
});

// ---- BIBLIOTHÈQUE JURIDIQUE ----
// GET /lois → liste des pays et textes de lois
app.get('/lois', (req, res) => {
  const donnees = lireDonnees();
  res.json(donnees.lois);
});

// ---- ROUTE PAR DÉFAUT (servir l'application) ----
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// ---- DÉMARRAGE DU SERVEUR ----
app.listen(PORT, () => {
  console.log('');
  console.log('🌍 ================================================');
  console.log('⚖️  MA-KATIZÔH AFRILEX GLOBAL - Serveur démarré !');
  console.log('🌍 ================================================');
  console.log(`✅ Le serveur tourne sur : http://localhost:${PORT}`);
  console.log('📂 Données stockées dans : donnees.json');
  console.log('🔴 Pour arrêter le serveur : appuyer sur Ctrl+C');
  console.log('');
});
