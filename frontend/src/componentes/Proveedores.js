import { useEffect, useState } from "react";

function Proveedores() {
  const [proveedores, setProveedores] = useState([]);
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/api/clientes")
      .then(res => res.json())
      .then(data => setProveedores(data));
  }, []);

  const agregarProveedores = async () => {
    const res = await fetch("http://localhost:5000/api/clientes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nombre, email }),
    });
    const data = await res.json();
    setProveedores([...proveedores, data]);
    setNombre("");
    setEmail("");
  };

  return (
    <div>
      <h2>Proveedores</h2>
      <input placeholder="Nombre" value={nombre} onChange={e => setNombre(e.target.value)} />
      <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
      <button onClick={agregarProveedor}>Agregar</button>
      <ul>
        {proveedores.map(c => <li key={c._id}>{c.nombre} - {c.email}</li>)}
      </ul>
    </div>
  );
}

export default Proveedores;