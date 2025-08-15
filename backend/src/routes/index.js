import rotasDeProdutos from "./productsRoutes.js";
import userRoutes from "./userRoutes.js";

const routes = (app) => {
    app.route("/").get( (req, res) => res.status(200).send("Bem-vindo à API do E-commerce") );
    app.use("/produtos", rotasDeProdutos);
    app.use("/usuarios", userRoutes);
};

export default routes;