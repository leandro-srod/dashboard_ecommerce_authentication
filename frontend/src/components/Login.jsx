import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Alert } from 'react-bootstrap';
import logo from '../img/dashboard.png';
import "./Login.css";

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [feedback, setFeedback] = useState({
    message: '',
    variant: '',
    show: false,
  });

  const navigate = useNavigate(); 
  const location = useLocation(); 

  useEffect(() => {
    if(location.state?.message){
      setFeedback({
        message: location.state.message,
        variant: 'info',
        show: true,
      });
    }
  }, [location.state]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFeedback({ ...feedback, show: false }); 

try {
      const apiUrl = import.meta.env.VITE_API_URL;
      const response = await fetch(`${apiUrl}/usuarios/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
        credentials: 'include' 
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Erro ao fazer login');  
      }

      const data = await response.json();

      setFeedback({
        message: data.message || 'Login bem-sucedido!',
        variant: 'success',
        show: true,
      });

  setTimeout(() => {
      if (data.isAdmin) {
          navigate('/admin');
      } else {
           navigate('/');
      }
    }, 1500); 
      

      }catch (err) {
      console.error('Erro de login:', err);
     setFeedback({
        message: err.message || 'Erro ao fazer login. Por favor, tente novamente.',
        variant: 'danger',
        show: true,
      });
    }
  };


  return (
    <>
    <div className="login-container">
      <div className="logo_div">
      <img className="logo_dashboard" src={logo} alt="Dashboard logo" /> </div>
      <form className="login-form" onSubmit={handleSubmit}>

       <h2>Login</h2>
     
        <div className="form-group">
          <label htmlFor="email">E-mail</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="email"          />
        </div>
        <div className="form-group">
          <label htmlFor="password">Senha</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="login-button">Entrar</button>
      </form>
    </div>

    <div className="alert-container">
      {/* Componente de alerta condicional */}
        {feedback.show && (
          <Alert
            variant={feedback.variant}
            onClose={() => setFeedback({ ...feedback, show: false })}
            dismissible
          >
            {feedback.message}
          </Alert>
        )}
        </div>
    </>
  );
   
}

export default Login;