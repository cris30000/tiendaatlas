import { useState } from "react";
import { AppBar, Tabs, Tab, Container, Typography, Box } from "@mui/material";
import Productos from "./componentes/Productos";
import Clientes from "./componentes/Clientes";
import Pedidos from "./componentes/Pedidos";

function App() {
  const [tab, setTab] = useState(0);

  return (
    <div>
      <AppBar position="static">
        <Typography variant="h4" align="center" sx={{ py: 1 }}>
          Tienda Virtual
        </Typography>
      </AppBar>

      <Container sx={{ mt: 4 }}>
        <Tabs
          value={tab}
          onChange={(e, newValue) => setTab(newValue)}
          centered
          indicatorColor="primary"
          textColor="primary"
        >
          <Tab label="Productos" />
          <Tab label="Clientes" />
          <Tab label="Pedidos" />
        </Tabs>

        <Box mt={4}>
          {tab === 0 && <Productos />}
          {tab === 1 && <Clientes />}
          {tab === 2 && <Pedidos />}
        </Box>
      </Container>
    </div>
  );
}

export default App;