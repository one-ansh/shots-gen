import { Request, Response } from "express";
import * as Sentry from "@sentry/node";
import { prisma } from "../config/prisma.js";

//get user credits

export const getUserCredits = async (req: Request, res: Response) => {
    try {
        const { userId } = req.auth();
        if (!userId) {
            return res.status(401).json({ message: "Unauthorized" })
        }
        res.status(200).json({ message: "User credits fetched successfully" })
    } catch (error: any) {
        Sentry.captureException(error);
        res.send(500).json({ message: error.code || error.message })
    }
}

// const get all user projects
export const getAllUserProjects = async (req: Request, res: Response) => {
    try {
        const { userId } = req.auth();
        const project = await prisma.project.findMany({
            where: { userId },
            orderBy: { createdAt: 'desc' }
        })
        res.json({ project });

    } catch (error: any) {
        Sentry.captureException(error);
        res.send(500).json({ message: error.code || error.message })
    }
}

//get by project id
export const getProjectById = async (req: Request, res: Response) => {
    try {
        const { userId } = req.auth();
        const projectId = req.params.projectId as string;


        const project = await prisma.project.findUnique({
            where: { id: projectId, userId },
        })
        if (!project) { return res.status(404).json({ message: 'Project not found' }) }

        if (!project?.generatedImage && !project?.generatedVideo) {
            return res.status(400).json({ message: 'Project not generated yet' })
        }
        res.json({ project });
    } catch (error: any) {
        Sentry.captureException(error);
        res.send(500).json({ message: error.code || error.message })
    }
}

//get toggle switch
export const toggleProjectPublic = async (req: Request, res: Response) => {
    try {

        const { userId } = req.auth();
        const projectId = req.params.projectId as string;
        const project = await prisma.project.findUnique({
            where: { id: projectId, userId },
        })
        if (!project) { return res.status(404).json({ message: 'Project not found' }) }

        if (!project?.generatedImage && !project?.generatedVideo) {
            return res.status(400).json({ message: 'Project not generated yet' })
        }

        await prisma.project.update({
            where: {id: projectId},
            data: {isPublished: !project.isPublished}
        })
        res.json({ isPublished: !project.isPublished });

    } catch (error: any) {
        Sentry.captureException(error);
        res.send(500).json({ message: error.code || error.message })
    }
}
