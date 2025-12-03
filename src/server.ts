import express, { Request, Response } from "express";
import { Pool } from "pg";
import dotenv from "dotenv";
import path from "path";

dotenv.config({ path: path.join(process.cwd(), ".env") });

const app = express();
const port = 5080;

// Body parser
app.use(express.json());

// PostgreSQL connection
const pool = new Pool({
  connectionString: `${process.env.CONNECTION_STRING}`,
});

// Initialize DB tables
const initDB = async () => {
  try {
    // Create fresh users table only if not exists
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users(
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(100) UNIQUE NOT NULL,
        phone VARCHAR(15),
        address TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT NOW()
      )
    `);

    // Create todos table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS todos(
        id SERIAL PRIMARY KEY,
        user_id INT REFERENCES users(id) ON DELETE CASCADE,
        title VARCHAR(255) NOT NULL,
        description TEXT,
        completed BOOLEAN DEFAULT false,
        due_date DATE,
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()
      )
    `);

    console.log("Database tables initialized successfully");
  } catch (err) {
    console.error("DB Initialization Error:", err);
  }
};

// Call initDB
initDB();

// Root route
app.get("/", (req: Request, res: Response) => {
  res.send("Next Level Programming Hero - CRUD Server is Running");
});

// POST /users - insert only name + email
app.post("/users", async (req: Request, res: Response) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({
      success: false,
      message: "name and email are required",
    });
  }

  try {
    const result = await pool.query(
      `INSERT INTO users(name, email) VALUES($1, $2) RETURNING *`,
      [name, email]
    );

    console.log("Inserted User:", result.rows[0]);

    return res.status(201).json({
      success: true,
      data: result.rows[0],
      message: "User inserted successfully",
    });
  } catch (err: any) {
    console.error("DB ERROR =>", err);

    return res.status(500).json({
      success: false,
      error: "Internal Server Error",
      message: err.message,
    });
  }
});

// Start server
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
