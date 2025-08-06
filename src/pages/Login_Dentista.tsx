import React, { useState } from "react";
import {
  TextField,
  Button,
  Container,
  Box,
  Typography,
  Link
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import backgroundImage from "../assets/foto.jpg";

const LoginDentista: React.FC = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!email.trim() || !password.trim()) {
      setErrorMessage("Por favor, completa todos los campos");
      return;
    }

    try {
      const response = await axios.post("http://localhost:5000/api/dentista/login", {
        email,
        password,
      });

      const token = response.data.token;
      console.log("Token recibido:", token);

      localStorage.setItem("token", `Bearer ${token}`);
      setErrorMessage("");

      // Redirigir después de login exitoso
      navigate("/Dashboard");
    } catch (error: any) {
      console.error("Error al iniciar sesión:", error);
      setErrorMessage(
        error.response?.data?.message || "Credenciales inválidas o error de conexión"
      );
    }
  };

  return (
    <Container maxWidth="sm">
      <Box sx={{ mt: 8, textAlign: "center" }}>
        <Typography variant="h4" gutterBottom>Iniciar Sesión - Dentista</Typography>

        <Box component="form" noValidate sx={{ mt: 2 }} onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="Correo Electrónico"
            margin="normal"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <TextField
            fullWidth
            label="Contraseña"
            margin="normal"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {errorMessage && (
            <Typography color="error" variant="body2" sx={{ mt: 2 }}>
              {errorMessage}
            </Typography>
          )}

          <Button type="submit" fullWidth variant="contained" color="primary" sx={{ mt: 3 }}>
            Ingresar
          </Button>
        </Box>

        <Box
          sx={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundImage: `url(${backgroundImage})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            zIndex: -1,
            opacity: 0.3,
          }}
        />

        <Typography variant="body2" sx={{ mt: 2 }}>
          ¿No tienes cuenta?{" "}
          <Link component="button" onClick={() => navigate("/Register_Dentista")}>
            Regístrate aquí
          </Link>
        </Typography>
      </Box>
    </Container>
  );
};

export default LoginDentista;
