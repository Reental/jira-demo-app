import { useState } from "react";
import "./App.css";

interface Referido {
  id: number;
  nombre: string;
  email: string;
  telefono: string;
  estado: "Pendiente" | "Contactado" | "Convertido";
  fechaRegistro: string;
}

function App() {
  const [referidos, setReferidos] = useState<Referido[]>([
    {
      id: 1,
      nombre: "Juan Pérez",
      email: "juan@email.com",
      telefono: "123-456-7890",
      estado: "Pendiente",
      fechaRegistro: "2024-01-15",
    },
    {
      id: 2,
      nombre: "María García",
      email: "maria@email.com",
      telefono: "987-654-3210",
      estado: "Contactado",
      fechaRegistro: "2024-01-14",
    },
    {
      id: 3,
      nombre: "Carlos López",
      email: "carlos@email.com",
      telefono: "555-123-4567",
      estado: "Convertido",
      fechaRegistro: "2024-01-13",
    },
    {
      id: 4,
      nombre: "Ana Martínez",
      email: "ana@email.com",
      telefono: "444-555-6666",
      estado: "Pendiente",
      fechaRegistro: "2024-01-12",
    },
    {
      id: 5,
      nombre: "Luis Rodríguez",
      email: "luis@email.com",
      telefono: "777-888-9999",
      estado: "Contactado",
      fechaRegistro: "2024-01-11",
    },
  ]);

  const getEstadoColor = (estado: string) => {
    switch (estado) {
      case "Pendiente":
        return "#e74c3c";
      case "Contactado":
        return "#f39c12";
      case "Convertido":
        return "#27ae60";
      default:
        return "#95a5a6";
    }
  };

  const cambiarEstado = (id: number, nuevoEstado: Referido["estado"]) => {
    setReferidos(
      referidos.map((referido) =>
        referido.id === id ? { ...referido, estado: nuevoEstado } : referido
      )
    );
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h1>👥 Sistema de Referidos</h1>

      <div
        style={{ background: "#f8f9fa", padding: "20px", borderRadius: "8px" }}
      >
        <h2>Lista de Referidos</h2>

        <div style={{ display: "grid", gap: "15px" }}>
          {referidos.map((referido) => (
            <div
              key={referido.id}
              style={{
                background: "white",
                padding: "20px",
                borderRadius: "8px",
                border: "1px solid #ddd",
                borderLeft: `5px solid ${getEstadoColor(referido.estado)}`,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div>
                  <h3 style={{ margin: "0 0 5px 0" }}>{referido.nombre}</h3>
                  <p style={{ margin: "5px 0", color: "#666" }}>
                    📧 {referido.email} | 📞 {referido.telefono}
                  </p>
                  <small style={{ color: "#888" }}>
                    Registrado: {referido.fechaRegistro}
                  </small>
                </div>

                <div style={{ textAlign: "right" }}>
                  <select
                    value={referido.estado}
                    onChange={(e) =>
                      cambiarEstado(
                        referido.id,
                        e.target.value as Referido["estado"]
                      )
                    }
                    style={{
                      padding: "8px 12px",
                      borderRadius: "5px",
                      backgroundColor: getEstadoColor(referido.estado),
                      color: "white",
                      border: "none",
                      cursor: "pointer",
                    }}
                  >
                    <option value="Pendiente">Pendiente</option>
                    <option value="Contactado">Contactado</option>
                    <option value="Convertido">Convertido</option>
                  </select>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Resumen */}
      <div
        style={{
          marginTop: "20px",
          display: "flex",
          gap: "15px",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            background: "#e74c3c",
            color: "white",
            padding: "15px",
            borderRadius: "8px",
            textAlign: "center",
          }}
        >
          <h3>{referidos.filter((r) => r.estado === "Pendiente").length}</h3>
          <p>Pendientes</p>
        </div>
        <div
          style={{
            background: "#f39c12",
            color: "white",
            padding: "15px",
            borderRadius: "8px",
            textAlign: "center",
          }}
        >
          <h3>{referidos.filter((r) => r.estado === "Contactado").length}</h3>
          <p>Contactados</p>
        </div>
        <div
          style={{
            background: "#27ae60",
            color: "white",
            padding: "15px",
            borderRadius: "8px",
            textAlign: "center",
          }}
        >
          <h3>{referidos.filter((r) => r.estado === "Convertido").length}</h3>
          <p>Convertidos</p>
        </div>
      </div>
    </div>
  );
}

export default App;
