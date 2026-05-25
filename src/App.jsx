import React, { useState, useEffect } from "react";
import "./App.css";
import Login from "./components/Login";
import Cartao from "./components/Cartao";
import Admin from "./components/Admin";

export default function App() {
  const [usuario, setUsuario] = useState(null);

  useEffect(() => {
    const dadosSalvos = localStorage.getItem("usuarioLogado");
    if (dadosSalvos) {
      setUsuario(JSON.parse(dadosSalvos));
    }
  }, []);

  const lidarComLoginSucesso = () => {
    const dadosSalvos = localStorage.getItem("usuarioLogado");
    if (dadosSalvos) {
      setUsuario(JSON.parse(dadosSalvos));
    }
  };

  const lidarComDeslogar = () => {
    localStorage.removeItem("usuarioLogado");
    setUsuario(null);
  };

  if (!usuario) {
    return <Login aoLogar={lidarComLoginSucesso} />;
  }

  if (usuario.perfil === "admin") {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', width: '100%', minHeight: '100vh', backgroundColor: '#f3f4f6' }}>
        <Admin aoDeslogar={lidarComDeslogar} />
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', width: '100%', minHeight: '100vh', backgroundColor: '#f3f4f6' }}>
      <Cartao />
    </div>
  );
}