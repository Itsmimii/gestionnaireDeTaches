const express = require("express");
const app = express();
const PORT = 3000;

// Middleware pour parser le JSON
app.use(express.json());

// Définir EJS comme moteur de vues
app.set("view engine", "ejs");

// --- Données simulées ---
let tasks = [
  { id: 1, title: "Apprendre Express", done: false },
  { id: 2, title: "Créer une application de démonstration", done: true },
];

// --- Routes ---

// Page d'accueil
app.get("/", (req, res) => {
  res.render("index", { user: "Oumaima" });
});

// Page des tâches
app.get("/tasks", (req, res) => {
  res.render("tasks", { tasks }); // 👈 envoie le tableau tasks à la vue
});

// --- Démarrage du serveur ---
app.listen(PORT, () =>
  console.log(`Serveur en cours d'exécution sur http://localhost:${PORT}`)
);
