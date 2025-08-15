import jwt from 'jsonwebtoken';  
import "dotenv/config";

// Middleware para proteger as rotas
const authMiddleware = (req, res, next) => {
    // 1. Pega o token do cookie da requisição
    const token = req.cookies.token;

    // 2. Se não houver token, nega o acesso
    if (!token) {
        return res.status(401).json({ message: 'Acesso negado: Token não fornecido.' });
    }

    try {
        // 3. Verifica o token com a chave secreta
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        // 4. Anexa as informações do usuário à requisição
        req.user = decoded;
        // 5. Permite que a requisição continue para a rota
        next();
    } catch (error) {
        // Token for inválido, nega o acesso
        return res.status(403).json({ message: 'Token inválido ou expirado.' });
    }
};

export default authMiddleware;