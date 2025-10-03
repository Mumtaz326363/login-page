const express = require("express");
const fs = require("fs");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

// Users stored in users.json file
const USERS_FILE = "./users.json";

// Helper function to read/write users
function getUsers() {
  if (!fs.existsSync(USERS_FILE)) return [];
  return JSON.parse(fs.readFileSync(USERS_FILE));
}

function saveUsers(users) {
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
}

// Signup API
app.post("/signup", (req, res) => {
  const { username, password } = req.body;
  let users = getUsers();

  if (users.find((u) => u.username === username)) {
    return res.status(400).json({ message: "User already exists" });
  }

  users.push({ username, password });
  saveUsers(users);

  res.json({ message: "Signup successful" });
});

// Login API
app.post("/login", (req, res) => {
  const { username, password } = req.body;
  let users = getUsers();

  const user = users.find(
    (u) => u.username === username && u.password === password
  );

  if (!user) return res.status(400).json({ message: "Invalid credentials" });

  res.json({ message: "Login successful" });
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
