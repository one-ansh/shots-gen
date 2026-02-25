import "./config/instrument.mjs";
import * as Sentry from "@sentry/node";
import "dotenv/config";
import express, { Request, Response } from 'express';
import cors from "cors";
import { clerkMiddleware } from '@clerk/express'
import 'dotenv/config';
import clerkWebHooks from "./controllers/clerk.js";
import userRoutes from "./routes/userRoutes.js";

const app = express();

// Middleware
app.use(cors())
app.post('/api/clerk',  express.raw({ type: 'application/json' }), clerkWebHooks )
app.use(express.json());
app.use(clerkMiddleware());

const PORT = process.env.PORT || 5000;

app.get('/', (req: Request, res: Response) => {
    res.send('Server is Live!');
});

app.get("/debug-sentry", function mainHandler(req, res) {
  throw new Error("My first Sentry error!");
});

app.use("/user", userRoutes);

//error handle
Sentry.setupExpressErrorHandler(app);

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});