import express, { Request, Response } from "express";
import {Pool} from "pg";
import dotenv from "dotenv";
import path from "path";
dotenv.config({path: path.join(process.cwd(), ".env")});

const app = express();
const port = 5080;


// parser
app.use(express.json());

const pool = new Pool({
  connectionString: `${process.env.CONNECTION_STRING}`,
})

const initDB = async () =>{
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users(
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    age INT NOT NULL,
    phone VARCHAR(15),
    address TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    update_at TIMESTAMP DEFAULT NOW()
    
    )`),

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
      )`)
}

initDB();










app.get("/", (req: Request, res: Response) => {
  res.send("Next Level Programming Hero - CRUD Server is Running");
});

app.post("/data", (req: Request, res: Response)=>{
  console.log(req.body);
  res.status(200).json({message: "Data received successfully"});

})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});