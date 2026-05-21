const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Base de données en mémoire
let utilisateurs = [
    { id: 1, nom: "Admin", email: "admin@ayefood.ci", password: "admin123", role: "admin" }
];

let commandes = [];
let nextId = 1;

// Plats disponibles
const plats = [
    { id: 1, name: "Pâtes Carbonara", price: 3500, emoji: "🍝", description: "Pâtes fraîches, crème, lardons" },
    { id: 2, name: "Thiéboudienne", price: 4000, emoji: "🍚", description: "Riz au poisson" },
    { id: 3, name: "Poulet DG", price: 5000, emoji: "🍗", description: "Poulet, plantain" },
    { id: 4, name: "Steak Frites", price: 4800, emoji: "🥩", description: "Steak, frites" },
    { id: 5, name: "Pizza Margherita", price: 4000, emoji: "🍕", description: "Tomate, mozzarella" },
    { id: 6, name: "Mafé", price: 4000, emoji: "🥜", description: "Riz sauce arachide" }
];

// Routes
app.get('/', (req, res) => {
    res.json({ message: "API AyeFood opérationnelle", status: "online" });
});

app.get('/api/plats', (req, res) => {
    res.json(plats);
});

app.post('/api/login', (req, res) => {
    const { email, password } = req.body;
    const user = utilisateurs.find(u => u.email === email && u.password === password);
    if (!user) {
        return res.status(400).json({ error: "Email ou mot de passe incorrect" });
    }
    res.json({ success: true, user });
});

app.post('/api/register', (req, res) => {
    const { nom, email, password } = req.body;
    if (utilisateurs.find(u => u.email === email)) {
        return res.status(400).json({ error: "Email déjà utilisé" });
    }
    const newUser = { id: utilisateurs.length + 1, nom, email, password, role: "etudiant" };
    utilisateurs.push(newUser);
    res.json({ success: true, user: newUser });
});

app.post('/api/commandes', (req, res) => {
    console.log("📦 Commande reçue:", req.body);
    const commande = {
        id: nextId++,
        ...req.body,
        dateCommande: new Date(),
        statut: "en_attente"
    };
    commandes.push(commande);
    res.json({ success: true, commande });
});

app.get('/api/commandes/utilisateur/:userId', (req, res) => {
    const userCommandes = commandes.filter(c => c.userId == req.params.userId);
    res.json(userCommandes);
});

app.listen(PORT, () => {
    console.log(`✅ Serveur AyeFood démarré sur le port ${PORT}`);
});