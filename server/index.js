//variables
import express from "express";
import mysql, { createPool } from "mysql2/promise"; // use promise-based queries
import cors from "cors";
import "dotenv/config";
import { v4 as uuidv4 } from "uuid"; //For environment variables
import bcrypt from "bcrypt";

const app = express();
const port = process.env.DB_PORT || 5000;

//Middleware
app.use(express.json());
app.use(cors({ origin: `http://localhost:5173` }));

// MySQL connection pool
const db = createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// Test route
app.get("/", (req, res) => {
  res.send(`Backend is running!`);
});

app.get("/users", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT id, name, age FROM users"); // omit password for security
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
// GET selected user
app.get("/users/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await db.query(
      "SELECT id, name, age FROM users WHERE id = ?",
      [id]
    ); // omit password for security
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
// CREATE new user
app.post("/users", async (req, res) => {
  try {
    const { name, age, password } = req.body;
    // Validation
    if (!name || !password || !age) {
      return res
        .status(400)
        .json({ error: "Name, password, and age are required." });
    }
    const id = uuidv4();
    const hashedPassword = await bcrypt.hash(password, 14);
    const sql = "insert into users (id, name, age, password) values (?,?,?,?)";
    await db.query(sql, [id, name, age, hashedPassword]);
    res.status(201).json({ message: "User created successfully", id });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

//Update user
app.put("/users/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { name, age } = req.body;

    if (!name && !age) {
      return res
        .status(400)
        .json({ error: "At least one field is required to update." });
    }

    const sql = "update users set name= ?, age = ? where id = ?";
    const [result] = await db.query(sql, [name, age, id]);

    if (result.affectedRows === 0)
      return res.status(404).json({ error: "User not found." });
    res.json({ message: "User updated successfully" });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});
//Delete user
app.delete("/users/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const sql = "delete from users where id =?";
    const [result] = await db.query(sql, [id]);
    if (result.affectedRows === 0)
      return res.status(404).json({ Error: "User not found." });
    res.json({ Message: `User Deleted successfully with id:${id}` });
  } catch (error) {
    return res.status(500).json({ Error: error.message });
  }
});

// Start server
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
