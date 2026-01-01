const express = require("express");
const cors = require("cors");

const app = express();
const port = 3000;

// 👇 CORS FIRST
app.use(cors());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

let notes = [];

app.get("/", (req, res) => {
  res.send("Server is live 🚀");
});

app.get("/notes", (req, res) => {
  res.json(notes);
});

app.post("/notes", (req, res) => {
  const { text } = req.body;

  if (!text) {
    return res.status(400).send("Note can't be empty");
  }

  const newNote = {
    id: Date.now(),
    text,
  };

  notes.push(newNote);
  res.status(201).json(newNote);
});

app.delete("/notes/:id", (req, res) => {
  const id = Number(req.params.id);
  notes = notes.filter(note => note.id !== id);

  res.json({ message: "Note deleted successfully" });
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
