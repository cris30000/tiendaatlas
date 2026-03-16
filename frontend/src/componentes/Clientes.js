import { useEffect, useState } from "react";
import { Card, CardContent, TextField, Button, Typography, Grid } from "@mui/material";

function Clientes() {
  const [clientes, setClientes] = useState([]);
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    // Aquí obtenemos los clientes desde el backend
    fetch("http://localhost:5000/api/clientes")
      .then(res => res.json())
      .then(data => setClientes(data))
      .catch(err => console.error("Error al obtener clientes:", err));
  }, []);

  const crearCliente = async (e) => {
    e.preventDefault();
    if (!nombre || !email) return alert("Completa nombre y email");

    try {
      const res = await fetch("http://localhost:5000/api/clientes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nombre, email }),
      });
      const data = await res.json();
      setClientes([...clientes, data]);
      setNombre("");
      setEmail("");
    } catch (err) {
      console.error("Error al crear cliente:", err);
      alert("No se pudo crear el cliente. Revisa la conexión con el backend.");
    }
  };

  return (
    <div>
      <Card sx={{ mb: 3, p: 2 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            Crear Cliente
          </Typography>
          <form onSubmit={crearCliente}>
            <Grid container spacing={2}>
              <Grid xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Nombre"
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                />
              </Grid>
              <Grid xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </Grid>
              <Grid xs={12}>
                <Button variant="contained" color="primary" type="submit">
                  Crear Cliente
                </Button>
              </Grid>
            </Grid>
          </form>
        </CardContent>
      </Card>

      <Typography variant="h6" gutterBottom>
        Lista de Clientes
      </Typography>
      {clientes.map((c) => (
        <Card key={c._id} sx={{ mb: 1, p: 1 }}>
          <CardContent>
            {c.nombre} - {c.email}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export default Clientes;