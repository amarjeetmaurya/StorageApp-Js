// src/app.js
import express from 'express';
// import morgan from 'morgan';
// import helmet from 'helmet';
import cors from 'cors';
import authRoutes from './routes/auth.routes.js';
import errorHandler from './middlewares/errorHandler.js';
import cookieParser from "cookie-parser"
import directoryRoutes from "./routes/directory.routes.js";
import fileRoutes from "./routes/file.routes.js";
import userRoutes from "./routes/user.routes.js";
import checkAuth from "./middlewares/authMiddleware.js";


const mySecretKey = process.env.SECRET_KEY;

const app = express();
// Global middlewares
// app.use(helmet());
// app.use(
//   cors({
//     origin: ["http://localhost:5173", "http://10.239.118.162:5173"],
//     credentials: true,
//   })
// );

app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  })
);

app.use(express.json());
// app.use(morgan('dev'));
app.use(cookieParser(mySecretKey));

app.get("/", (req, res) => {
  res.json({sucess : "Hello from server!!"})
})


// Protected Routes
app.use("/directory", checkAuth, directoryRoutes);
app.use("/file", checkAuth, fileRoutes);
app.use("/user", checkAuth, userRoutes);

// Public Routes
app.use('/auth', authRoutes);

// health
app.get("/health", (req, res) => res.send("Server is running"));

// Error handler (last middleware)
app.use(errorHandler);

export default app;
