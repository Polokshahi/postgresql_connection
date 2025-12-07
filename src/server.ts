
import express, { Request, Response, } from "express";
import config from "./config/index.js";
import initDB, { pool } from "./config/db.js";
import logger from "./middleware/logger.js";
import { userRoutes } from "./modules/user/user.routes.js";
import { authRoutes } from "./modules/auth/auth.route.js";



const app = express();
const port = config.port;

// Body parser
app.use(express.json());



// Call initDB
initDB();





app.get("/", logger, (req: Request, res: Response) => {
  res.send("Hello Next Level Developers!");
});

// Root route
app.get("/", (req: Request, res: Response) => {
  res.send("Next Level Programming Hero - CRUD Server is Running");
});

// POST /users - insert only name + email
app.use('/users', userRoutes);

app.use('/auth', authRoutes);




// todos crud
app.post("/todos", async (req: Request, res: Response) => {
  const { user_id, title } = req.body;

  try {
    const result = await pool.query(
      `INSERT INTO todos(user_id, title) VALUES($1, $2) RETURNING *`,
      [user_id, title]
    );
    res.status(201).json({
      success: true,
      message: "Todo created",
      data: result.rows[0],
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
});





app.get("/todos", async (req: Request, res: Response) => {
  try {
    const result = await pool.query(`SELECT * FROM todos`);

    res.status(200).json({
      success: true,
      message: "todos retrieved successfully",
      data: result.rows,
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message,
      datails: err,
    });
  }
});







// not found route

app.use((req: Request, res: Response)=>{
  res.status(404).json({
    success: false,
    message: "Route Not Found",
    path: req.path,
  })
})













// Start server
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
