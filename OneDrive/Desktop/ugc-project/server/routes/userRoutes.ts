import express from "express";
import { getAllUserProjects, getProjectById, getUserCredits, toggleProjectPublic } from "../controllers/userController.js";
import { protect } from "../middlewares/auth.js";


const userRoutes = express.Router();

userRoutes.get("/credits",protect, getUserCredits);
userRoutes.get("/project/:projectId",protect, getProjectById);
userRoutes.get("/projects",protect, getAllUserProjects);
userRoutes.put("/publish/:projectId",protect, toggleProjectPublic);

export default userRoutes;