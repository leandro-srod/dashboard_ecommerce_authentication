import { Link, useNavigate } from "react-router-dom";
import { Nav, Navbar} from "react-bootstrap";
import './AdminHeader.css';
import axios from "axios";
import DashboardIcon from '../img/dashboard.png';

function AdminHeader() {
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await axios.post(`${import.meta.env.VITE_API_URL}/usuarios/logout`, {}, {
                withCredentials: true
            });
            navigate('/');
        } catch (error) {
            console.error("Erro ao fazer logout:", error);
            navigate('/');
        }
    };

  return (
    <Navbar expand="lg" className="navbar">
        <Navbar.Brand className="d-flex align-items-center">
           <img
                    src={DashboardIcon}
                    alt="Dashboard Icon"
                    height="30"
                />{' '}
          <a>DASHBOARD</a></Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            {/*Link para a página de cadastro de produtos*/}
            <Nav.Link as={Link} to="/admin/cadastrar-produtos">Cadastrar Produtos</Nav.Link>
            {/*Link para a página de edição de produtos cadastrados*/}
            <Nav.Link as={Link} to="/admin/editar-produtos">Editar Produtos</Nav.Link>
            </Nav>
            <Nav>
            {/*<Nav.Link> com o evento onClick para chamar a função de logout */}
            <Nav.Link onClick={handleLogout}>Sair</Nav.Link>
            </Nav>
        </Navbar.Collapse>
      
    </Navbar>
  );
}

export default AdminHeader;