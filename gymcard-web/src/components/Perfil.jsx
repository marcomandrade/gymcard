import React, { useState, useEffect } from 'react';

export default function Perfil() {
  const [usuario, setUsuario] = useState({
    nome: "Estudante",
    email: "estudante@universidade.edu.br",
    matricula: "20230001",
    vinculo: "Graduação / CCT",
    validade: "12/2026",
    tipo: "aluno"
  });

  useEffect(() => {
    const usuarioLogado = localStorage.getItem('usuarioLogado');
    if (usuarioLogado) {
      const dadosRecuperados = JSON.parse(usuarioLogado);
      
      if (dadosRecuperados.email === 'admin@universidade.edu.br' || dadosRecuperados.tipo === 'admin') {
        setUsuario({
          nome: "Coordenação",
          email: "admin@universidade.edu.br",
          matricula: "—",
          vinculo: "Administração Geral",
          validade: "Vitalício",
          tipo: "admin"
        });
      } else {
        setUsuario({
          nome: dadosRecuperados.nome || "Ana Costa", 
          email: dadosRecuperados.email || "joao.silva@universidade.edu.br",
          matricula: dadosRecuperados.matricula || "20230047",
          vinculo: "Graduação / CCT",
          validade: "12/2026",
          tipo: "aluno"
        });
      }
    }
  }, []);

  return (
    <div style={{ width: '100%', minHeight: '100vh', backgroundColor: '#f8fafc', fontFamily: 'sans-serif', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '40px' }}>
      
      <div style={{ marginBottom: '32px', textAlign: 'center' }}>
        <h1 style={{ fontSize: '28px', color: '#0f172a', fontWeight: '800', margin: '0 0 6px 0' }}>Meu Perfil</h1>
        <p style={{ color: '#64748b', margin: 0, fontSize: '14px' }}>Gerencie as suas informações cadastrais e conta institucional</p>
      </div>

      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', border: '1px solid #e2e8f0', padding: '40px', width: '100%', maxWidth: '680px', boxSizing: 'border-box' }}>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', borderBottom: '1px solid #f1f5f9', paddingBottom: '28px', marginBottom: '28px' }}>
          <div style={{ width: '64px', height: '64px', borderRadius: '50%', backgroundColor: usuario.tipo === 'admin' ? '#f97316' : '#ccfbf1', color: usuario.tipo === 'admin' ? '#ffffff' : '#0d9488', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', fontWeight: '700' }}>
            {usuario.nome.charAt(0).toUpperCase()}
          </div>
          <div>
            <h2 style={{ fontSize: '22px', color: '#0f172a', margin: 0, fontWeight: '700' }}>{usuario.nome}</h2>
            <span style={{ display: 'inline-block', backgroundColor: '#f1f5f9', color: '#475569', fontSize: '12px', fontWeight: '600', padding: '4px 12px', borderRadius: '20px', marginTop: '6px' }}>
              {usuario.tipo === 'admin' ? 'Administrador' : 'Estudante Regular'}
            </span>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
          <div>
            <label style={{ fontSize: '11px', fontWeight: '700', color: '#94a3b8', textTransform: 'uppercase', display: 'block', marginBottom: '8px' }}>E-mail Institucional</label>
            <div style={{ backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '14px', fontSize: '14px', color: '#0f172a', fontWeight: '600' }}>
              {usuario.email}
            </div>
          </div>

          <div>
            <label style={{ fontSize: '11px', fontWeight: '700', color: '#94a3b8', textTransform: 'uppercase', display: 'block', marginBottom: '8px' }}>Número de Matrícula</label>
            <div style={{ backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '14px', fontSize: '14px', color: '#0f172a', fontWeight: '600' }}>
              {usuario.matricula}
            </div>
          </div>

          <div>
            <label style={{ fontSize: '11px', fontWeight: '700', color: '#94a3b8', textTransform: 'uppercase', display: 'block', marginBottom: '8px' }}>Vínculo com a Instituição</label>
            <div style={{ backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '14px', fontSize: '14px', color: '#0f172a', fontWeight: '600' }}>
              {usuario.vinculo}
            </div>
          </div>

          <div>
            <label style={{ fontSize: '11px', fontWeight: '700', color: '#94a3b8', textTransform: 'uppercase', display: 'block', marginBottom: '8px' }}>Validade do Acesso</label>
            <div style={{ backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '14px', fontSize: '14px', color: usuario.tipo === 'admin' ? '#0f172a' : '#0d9488', fontWeight: '700' }}>
              {usuario.validade}
            </div>
          </div>
        </div>

      </div>

      {usuario.tipo !== 'admin' && (
        <div style={{ display: 'flex', gap: '12px', backgroundColor: '#fffbeb', border: '1px solid #fef3c7', borderRadius: '12px', padding: '16px', maxWidth: '680px', width: '100%', marginTop: '24px', boxSizing: 'border-box' }}>
          <span>⚠️</span>
          <p style={{ margin: 0, fontSize: '12px', color: '#b45309', lineHeight: '1.5', fontWeight: '500' }}>
            Os dados acima são integrados diretamente com a base de dados da Secretaria Acadêmica. Para solicitar qualquer alteração cadastral ou renovação de matrícula, por favor contacte o suporte.
          </p>
        </div>
      )}

    </div>
  );
}