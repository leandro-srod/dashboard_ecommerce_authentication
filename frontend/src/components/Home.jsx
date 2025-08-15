import logo from '../img/dashboard.png';
import { Link } from 'react-router-dom';


function Home(){
    return(

  <>
  <div className="logo_div">
    <img className="logo_dashboard" src={logo} alt="Dashboard logo" /> </div>
    <div home align='center'><h1>Bem-vindo ao E-commerce!</h1>
    <p>Tela para inserir homepage.</p>
    <p>Se você é um administrador, faça o login para gerenciar os produtos.</p>
    
    
    
    <Link to="/usuarios/login">Ir para o Login</Link>
        </div>
        </>
   );
}

export default Home;