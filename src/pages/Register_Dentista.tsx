import React, { useState } from "react";
import { TextField, Button, Container, Box, Typography, Link } from "@mui/material";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import backgroundImage from '../assets/foto.jpg';

const RegisterDentista: React.FC = () => {
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [speciality, setSpeciality] = useState('');
  const [licence, setLicence] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    try {
      const response = await axios.post('http://localhost:5000/api/dentista/register', {
        name,
        email,
        password,
        speciality,
        licence
      });
      console.log("Registro exitoso:", response.data);
      navigate("/Login_Dentista");
    } catch (error: any) {
      console.error(error);
      setErrorMessage(error.response?.data?.error || "Error al registrar el dentista");
    }
  };

  return (
    <Container maxWidth="sm">
      <Box sx={{ mt: 8, textAlign: "center" }}>
        <Typography variant="h4" gutterBottom>Registro Dentista</Typography>

        <Box component="form" noValidate sx={{ mt: 2 }} onSubmit={handleSubmit}>
          <TextField fullWidth label="Nombre" margin="normal" value={name} onChange={(e) => setName(e.target.value)} required />
          <TextField fullWidth label="Correo Electrónico" margin="normal" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <TextField fullWidth label="Contraseña" margin="normal" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          <TextField fullWidth label="Especialidad" margin="normal" value={speciality} onChange={(e) => setSpeciality(e.target.value)} required />
          <TextField fullWidth label="Número de Licencia" margin="normal" value={licence} onChange={(e) => setLicence(e.target.value)} required />

          {errorMessage && <Typography color="error" variant="body2">{errorMessage}</Typography>}

          <Button fullWidth variant="contained" type="submit" sx={{ mt: 3 }}>Registrarse</Button>
        </Box>

        <Box sx={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundImage: `url(${backgroundImage})`, backgroundSize: 'cover', backgroundPosition: 'center', zIndex: -1, opacity: 0.3 }} />

        <Typography variant="body2" sx={{ mt: 2 }}>
          ¿Ya tienes cuenta? <Link component="button" onClick={() => navigate("/Login_Dentista")}>Inicia sesión aquí</Link>
        </Typography>
      </Box>
    </Container>
  );
};

export default RegisterDentista;
