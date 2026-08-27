// ============================================
// 🚦 AUTH ROUTES — Register and Login endpoints
// ============================================
// These routes handle user authentication — creating an account and signing in.

import express from "express";
import { Register, Login } from "../controllers/auth.js";

const AuthRoutes = express.Router();

/**
 * @swagger
 * /api/register:
 *   post:
 *     summary: Register new user
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               fullName:
 *                 type: string
 *               email:
 *                 type: string
 *               PhoneNumber:
 *                 type: string
 *               password:
 *                 type: string
 *             required:
 *               - fullName
 *               - email
 *               - PhoneNumber
 *               - password
 *     responses:
 *       201:
 *         description: User registered successfully
 *       400:
 *         description: Bad request
 */
// JSDoc comments like the one above are used by swagger-jsdoc to generate API docs.

// POST /api/register — Create a new user account
AuthRoutes.post("/api/register", Register);

// POST /api/login — Sign in with email and password
AuthRoutes.post("/api/login", Login);

export default AuthRoutes;
