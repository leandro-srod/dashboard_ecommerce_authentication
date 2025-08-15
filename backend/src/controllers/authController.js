import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import "dotenv/config";

async function logout(req, res) {
try {
     res.cookie('token', '', { expires: new Date(0), httpOnly: true });
     res.status(200).json({ message: 'Logout bem-sucedido.' });
} catch (error) {
console.error("Erro no logout: ", error);
        res.status(500).json({ message: 'Erro interno do servidor.' });   
}
}

async function login (req, res){
    if (!req.body.email || !req.body.password) {
        return res.status(400).json({ message: 'Email e senha são obrigatórios' });
    }
    if (typeof req.body.email !== 'string' || typeof req.body.password !== 'string') {
        return res.status(400).json({ message: 'Email e senha devem ser strings' });
    }
    if (req.body.email.trim() === '' || req.body.password.trim() === '') {
        return res.status(400).json({ message: 'Email e senha não podem estar vazios' });
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(req.body.email)) { 
        return res.status(400).json({ message: 'Email inválido' });
    }   
   
    const { email, password } = req.body;

     try {
         const existingUser = await User.findOne({ email });
            if (!existingUser) {
                return res.status(404).json({ message: 'Usuário não encontrado' });
            }
        const isMatch = await existingUser.comparePassword(password);
        if (!isMatch) {
            return res.status(401).json({ message: 'Senha incorreta' });
        }

        const isAdmin = existingUser.isAdmin || false;

        const token = jwt.sign(
            { id: existingUser._id, 
              username: existingUser.username,
            isAdmin: isAdmin }, process.env.JWT_SECRET, { expiresIn: '1h' });

        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production', // Use secure cookies in production
            sameSite: 'Strict', // Prevent CSRF attacks
            maxAge: 3600000 // 1 hour
        });

        if (isAdmin) {
            return res.status(200).json({ 
                message: 'Login de administrador bem-sucedido.', 
                isAdmin: true 
            });
        } else {
            return res.status(200).json({ 
                message: 'Login de usuário bem-sucedido.',
                isAdmin: false
            });
        }

    } catch (error) {
        console.log("Erro de login: ", error);        
        res.status(500).json({ message: 'Erro ao interno do servidor' });
    }
   
}

async function checkAuth(req, res) {
    try {
        // Se o middleware `authMiddleware` passou, `req.user` existe.
        // A lógica do controller aqui é apenas pegar os dados do usuário
        // que o middleware já validou e anexou à requisição.
        res.status(200).json({
            isAuthenticated: true,
            isAdmin: req.user.isAdmin
        });
    } catch (error) {
        console.error("Erro na verificação de autenticação:", error);
        res.status(500).json({ message: 'Erro interno do servidor.' });
    }
}

export default { login, logout, checkAuth };