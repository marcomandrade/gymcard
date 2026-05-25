import React, { useState } from "react";

export default function Login({ aoLogar }) {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");

  const lidarComEnvio = (e) => {
    e.preventDefault();
    setErro("");

    if (!email || !senha) {
      setErro("Por favor, preencha todos os campos.");
      return;
    }

    const emailLower = email.toLowerCase();
    const ehAdmin = emailLower.includes("coord") || emailLower.includes("admin");

    const dadosUsuario = {
      email: email,
      nome: ehAdmin ? "Coordenação" : "João Silva",
      perfil: ehAdmin ? "admin" : "aluno",
    };

    localStorage.setItem("usuarioLogado", JSON.stringify(dadosUsuario));
    aoLogar();
  };

  return (
    <div style={{ display: "flex", width: "100vw", height: "100vh", fontFamily: "sans-serif", backgroundColor: "#f8fafc" }}>
      
      <div style={{ flex: 1, background: "linear-gradient(135deg, #0b3c46 0%, #06242a 100%)", color: "#ffffff", display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 60px" }}>
        <div style={{ maxWidth: "480px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "36px" }}>
            <span style={{ fontSize: "32px" }}></span>
            <span style={{ fontSize: "28px", fontWeight: "800" }}>Gym<span style={{ color: "#2ec4b6" }}>Card</span></span>
          </div>

          <h1 style={{ fontSize: "40px", fontWeight: "800", margin: "0 0 20px 0" }}>
            O ginásio universitário na  <span style={{ color: "#2ec4b6" }}> </span>
          </h1>
                    <h1 style={{ fontSize: "40px", fontWeight: "800", margin: "0 0 20px 0" }}>
             palma da <span style={{ color: "#2ec4b6" }}>sua mão</span>
          </h1>
          
          <p style={{ fontSize: "16px", color: "#9cd1d4", lineHeight: "1.6", margin: "0 0 40px 0" }}>
            Acesse o ginásio com seu cartão virtual. Sem papel, sem fila, sem complicação.
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            {[
              "Cartão digital com QR Code único",
              "Acesso liberado em segundos",
              "Histórico completo de entradas",
              "Painel administrativo para a coordenação"
            ].map((texto, index) => (
              <div key={index} style={{ display: "flex", gap: "14px", fontSize: "15px" }}>
                <span style={{ color: "#2ec4b6", fontWeight: "bold" }}></span>
                <span>{texto}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "40px" }}>
        <div style={{ width: "100%", maxWidth: "420px", backgroundColor: "#ffffff", padding: "40px", borderRadius: "24px", boxShadow: "0 10px 25px rgba(0,0,0,0.05)" }}>
          
          <h2 style={{ fontSize: "24px", fontWeight: "800", color: "#0f172a", margin: "0 0 8px 0" }}>Bem-vindo de volta</h2>
          <p style={{ fontSize: "14px", color: "#64748b", margin: "0 0 32px 0" }}>Faça login com seu e-mail institucional ou matrícula</p>

          <form onSubmit={lidarComEnvio} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            
            {erro && (
              <div style={{ backgroundColor: "#fef2f2", color: "#dc2626", padding: "12px", borderRadius: "8px", fontSize: "13px", fontWeight: "500" }}>
                 {erro}
              </div>
            )}

            <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              <label style={{ fontSize: "12px", fontWeight: "700", color: "#475569" }}>E-mail Institucional ou Matrícula</label>
              <input 
                type="text" 
                placeholder="exemplo@universidade.edu.br"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{ width: "100%", padding: "12px", fontSize: "14px", borderRadius: "10px", border: "1px solid #cbd5e1", backgroundColor: "#f8fafc", boxSizing: "border-box" }}
              />
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              <label style={{ fontSize: "12px", fontWeight: "700", color: "#475569" }}>Senha</label>
              <input 
                type="password" 
                placeholder="••••••••"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                style={{ width: "100%", padding: "12px", fontSize: "14px", borderRadius: "10px", border: "1px solid #cbd5e1", backgroundColor: "#f8fafc", boxSizing: "border-box" }}
              />
            </div>

            <button 
              type="submit"
              style={{ width: "100%", padding: "14px", backgroundColor: "#0b3c46", color: "#ffffff", border: "none", borderRadius: "10px", fontSize: "14px", fontWeight: "600", cursor: "pointer", marginTop: "10px" }}
            >
              Entrar 
            </button>
          </form>

        </div>
      </div>

    </div>
  );
}