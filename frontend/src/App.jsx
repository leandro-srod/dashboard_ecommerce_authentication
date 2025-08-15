import { BrowserRouter as Router } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import './App.css';
import './components/Footer.css';
import AppRoutes from "./routes/AppRoutes.jsx"; 

function App() {
  return (
    <Router> 
      <div className="site-wrapper"> 
        
        <main className="main-content"> {/*  Div para o conteúdo principal */}
          {/* AppRoutes é o componente que, com base na URL, renderizará ProductForm, ProductEditPage, etc. */}
          <AppRoutes />
        </main>

        <div className="footer">
          <p>&copy; Dashboard E-commerce 2025.</p>
        </div>
      </div>
    </Router>
  );
}

export default App;
