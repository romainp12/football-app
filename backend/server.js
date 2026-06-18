const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const MONGO_URL = process.env.MONGO_URL || "mongodb://localhost:27017/football";

mongoose
  .connect(MONGO_URL)
  .then(() => {
    console.log("Connected to MongoDB");
    seedData();
  })
  .catch((err) => console.error("MongoDB connection error:", err));

const playerSchema = new mongoose.Schema({
  name: String,
  team: String,
  goals: Number,
  position: String,
});

const Player = mongoose.model("Player", playerSchema);

async function seedData() {
  const count = await Player.countDocuments();
  if (count > 0) return;

  await Player.insertMany([
    { name: "Ousmane Dembélé", team: "Paris Saint Germain", goals: 34, position: "Attaquant" },
    { name: "Kylian Mbappé", team: "Real Madrid", goals: 31, position: "Attaquant" },
    { name: "Michael Olise", team: "FC Bayern Munich", goals: 29, position: "Attaquant" },
    { name: "Erling Haaland", team: "Man City", goals: 27, position: "Attaquant" },
    { name: "Vinicius Jr", team: "Real Madrid", goals: 24, position: "Ailier" },
    { name: "Lamine Yamal", team: "FC Barcelone", goals: 15, position: "Ailier" },
    { name: "Lionel Messi", team: "Inter Miami", goals: 12, position: "Attaquant" },
  ]);
  console.log("Data seeded");
}

app.get("/api/health", (req, res) => res.json({ status: "ok" }));

app.get("/api/players", async (req, res) => {
  const players = await Player.find().sort({ goals: -1 });
  res.json(players);
});

app.post("/api/players", async (req, res) => {
  const player = new Player(req.body);
  await player.save();
  res.status(201).json(player);
});

app.delete("/api/players/:id", async (req, res) => {
  await Player.findByIdAndDelete(req.params.id);
  res.json({ message: "Joueur supprimé" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
