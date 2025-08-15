import { Routes, Route, Navigate } from "react-router-dom";
import ProductForm from "../components/ProductForm.jsx";
import AdminLayout from "../components/AdminLayout.jsx";
import EditProduct from "../components/EditProduct.jsx";
import Home from "../components/Home.jsx";
import Login from "../components/Login.jsx";
import EditProductSingle from "../components/EditProductSingle.jsx";
import ProtectedRoute from "../components/ProtectedRoute.jsx";

function AppRoutes() {
    return (
        <Routes>

            {/* Rota para o login */}
            <Route path="/usuarios/login" element={<Login />} />

            {/* Rota para uma página de 404 (Não Encontrado) */}
            <Route path="*" element={<h2>404 - Página Não Encontrada</h2>} />

            <Route path="/" element={<Home />} />

          {/* Rotas protegidas */}
            <Route element={<ProtectedRoute isAdmin={true} />}>
                <Route path="/admin" element={<AdminLayout />}>
                    <Route index element={<Navigate to="cadastrar-produtos" replace />} />
                    <Route path="cadastrar-produtos" element={<ProductForm />} />
                    <Route path="editar-produtos" element={<EditProduct />} />
                    <Route path="editar-produto/:id" element={<EditProductSingle />} />
                </Route>
            </Route>

        </Routes>
    );
}

export default AppRoutes;