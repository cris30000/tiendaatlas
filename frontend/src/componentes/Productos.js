import { useEffect, useState } from "react";
import { Card, CardContent, TextField, Button, Typography, Grid } from "@mui/material";

function Productos() {
  const [productos, setProductos] = useState([]);
  const [nombre, setNombre] = useState("");
  const [precio, setPrecio] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/api/productos")
      .then(res => res.json())
      .then(data => setProductos(data));
  }, []);

  const crearProducto = async (e) => {
    e.preventDefault();
    if (!nombre || !precio) return alert("Completa nombre y precio");

    const res = await fetch("http://localhost:5000/api/productos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nombre, precio: Number(precio) }),
    });
    const data = await res.json();
    setProductos([...productos, data]);
    setNombre("");
    setPrecio("");
  };

  return (
    <div>
      <Card sx={{ mb: 3, p: 2 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            Crear Producto
          </Typography>
          <form onSubmit={crearProducto}>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Nombre"
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField
                  fullWidth
                  label="Precio"
                  type="number"
                  value={precio}
                  onChange={(e) => setPrecio(e.target.value)}
                />
              </Grid>
              <Grid item xs={12} sm={2}>
                <Button variant="contained" color="primary" type="submit" fullWidth>
                  Crear
                </Button>
              </Grid>
            </Grid>
          </form>
        </CardContent>
      </Card>

      <Typography variant="h6" gutterBottom>
        Lista de Productos
      </Typography>
      {productos.map((p) => (
        <Card key={p._id} sx={{ mb: 1, p: 1 }}>
          <CardContent>
            {p.nombre} - ${p.precio}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export default Productos;