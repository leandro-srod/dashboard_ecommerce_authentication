import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import conectaNaDatabase from "./config/dbConnect.js";
import routes from "./routes/index.js";

const conexao = await conectaNaDatabase();

conexao.on("error", (erro) => {
    console.log("Erro de conexão:", erro);   
});

conexao.once("open", () => {
    console.log("Conexão com o banco feita com sucesso!");
});

const app = express();
app.use(express.json());
app.use(cookieParser());
// Configuração do CORS
// O cors() precisa de um objeto de configuração
app.use(cors({
    origin: 'http://localhost:5173', // Frontend origem
    credentials: true,               // Permite o envio de cookies (withCredentials: true)
}));

routes(app);

export default app;