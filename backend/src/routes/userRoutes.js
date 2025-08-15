import express from 'express';
import authController from '../controllers/authController.js';
import authMiddleware from '../middlewares/authMiddleware.js';

const userRoutes = express.Router();

// Rota de Login
userRoutes.post('/login', authController.login);
// Rota de Logout
userRoutes.post('/logout', authController.logout);

// Rota para verificar autenticação
// O middleware é executado primeiro, seguido pelo controlador
userRoutes.get('/check-auth', authMiddleware, authController.checkAuth);

export default userRoutes;