import { useEffect, useState } from "react";
import {
  Card, CardContent, Typography, Select, MenuItem, Checkbox, TextField, Button, FormControl, InputLabel, Grid
} from "@mui/material";

function Pedidos() {
  const [clientes, setClientes] = useState([]);
  const [productos, setProductos] = useState([]);
  const [pedidos, setPedidos] = useState([]);

  const [clienteId, setClienteId] = useState("");
  const [productosSeleccionados, setProductosSeleccionados] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/clientes")
      .then(res => res.json())
      .then(data => setClientes(data));

    fetch("http://localhost:5000/api/productos")
      .then(res => res.json())
      .then(data => setProductos(data));

    fetchPedidos();
  }, []);

  const fetchPedidos = () => {
    fetch("http://localhost:5000/api/pedidos")
      .then(res => res.json())
      .then(data => setPedidos(data));
  };

  const toggleProducto = (productoId) => {
    const index = productosSeleccionados.findIndex(p => p.producto === productoId);
    if (index === -1) {
      setProductosSeleccionados([...productosSeleccionados, { producto: productoId, cantidad: 1 }]);
    } else {
      setProductosSeleccionados(productosSeleccionados.filter(p => p.producto !== productoId));
    }
  };

  const cambiarCantidad = (productoId, cantidad) => {
    const nuevos = productosSeleccionados.map(p =>
      p.producto === productoId ? { ...p, cantidad: Number(cantidad) } : p
    );
    setProductosSeleccionados(nuevos);
  };

  const crearPedido = async () => {
    if (!clienteId || productosSeleccionados.length === 0) {
      alert("Selecciona un cliente y al menos un producto");
      return;
    }

    const res = await fetch("http://localhost:5000/api/pedidos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ cliente: clienteId, productos: productosSeleccionados }),
    });
    const data = await res.json();
    setPedidos([...pedidos, data]);
    setClienteId("");
    setProductosSeleccionados([]);
  };

  return (
    <div>
      <Card sx={{ mb: 3, p: 2 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom>Crear Pedido</Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel>Cliente</InputLabel>
                <Select value={clienteId} onChange={(e) => setClienteId(e.target.value)}>
                  {clientes.map(c => (
                    <MenuItem key={c._id} value={c._id}>{c.nombre}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12}>
              <Typography variant="subtitle1">Productos:</Typography>
              {productos.map(p => {
                const seleccionado = productosSeleccionados.find(s => s.producto === p._id);
                return (
                  <Grid container alignItems="center" spacing={1} key={p._id}>
                    <Grid item>
                      <Checkbox
                        checked={!!seleccionado}
                        onChange={() => toggleProducto(p._id)}
                      />
                    </Grid>
                    <Grid item xs={4}>{p.nombre} - ${p.precio}</Grid>
                    {seleccionado && (
                      <Grid item xs={2}>
                        <TextField
                          type="number"
                          size="small"
                          label="Cantidad"
                          value={seleccionado.cantidad}
                          onChange={e => cambiarCantidad(p._id, e.target.value)}
                        />
                      </Grid>
                    )}
                  </Grid>
                );
              })}
            </Grid>
            <Grid item xs={12}>
              <Button variant="contained" color="primary" onClick={crearPedido}>
                Crear Pedido
              </Button>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      <Typography variant="h6" gutterBottom>Lista de Pedidos</Typography>
      {pedidos.map((pedido) => (
        <Card key={pedido._id} sx={{ mb: 1, p: 1 }}>
          <CardContent>
            Cliente: {pedido.cliente?.nombre || pedido.cliente} <br />
            Productos: {pedido.productos.map(pr => {
              const prod = productos.find(prod => prod._id === pr.producto) || {};
              return `${prod.nombre || pr.producto} (${pr.cantidad}) `;
            }).join(", ")} <br />
            Estado: {pedido.estado}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export default Pedidos;