import React, { useEffect, useState } from 'react';

// Mantemos os dados iniciais como padrão para a tabela não começar vazia
const DADOS_RESERVAS_PADRAO = [
  { id: 1, nome: "Ana Costa", matricula: "20230047", modalidade: "Pilates", data: "Hoje, 23 de março", horario: "08:00" },
  { id: 2, nome: "João Silva", matricula: "20230001", modalidade: "Spinning", data: "Hoje, 23 de março", horario: "19:00" },
  { id: 3, nome: "Maria Lima", matricula: "20230018", modalidade: "Natação", data: "Amanhã, 24 de março", horario: "10:30" },
  { id: 4, nome: "Luiza Fernandes", matricula: "20230061", modalidade: "Yoga", data: "Amanhã, 24 de março", horario: "17:15" }
];

export default function Reservas({ pesquisa, setPesquisa, estilos }) {
  const [reservas, setReservas] = useState([]);

  // Carrega as reservas feitas pelo localStorage juntamente com os dados padrão
  useEffect(() => {
    const reservasLocais = localStorage.getItem('listaReservas');
    if (reservasLocais) {
      const salvas = JSON.parse(reservasLocais);
      // Junta as novas reservas feitas no site com as reservas padrão do sistema
      setReservas([...salvas, ...DADOS_RESERVAS_PADRAO]);
    } else {
      setReservas(DADOS_RESERVAS_PADRAO);
    }
  }, []);

  // Filtra as reservas de acordo com a pesquisa do usuário
  const reservasFiltradas = reservas.filter(r =>
    r.nome.toLowerCase().includes(pesquisa.toLowerCase()) || r.matricula.includes(pesquisa)
  );

  return (
    <div style={{ backgroundColor: '#ffffff', borderRadius: '12px', border: '1px solid #e2e8f0', overflow: 'hidden' }}>
      <div style={{ padding: '16px 24px', borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 style={{ margin: 0, fontSize: '15px', color: '#111827', fontWeight: 'bold' }}>Horários Agendados</h3>
        <input
          type="text"
          placeholder="Buscar por aluno ou matrícula..."
          value={pesquisa}
          onChange={(e) => setPesquisa(e.target.value)}
          style={{ padding: '6px 12px', fontSize: '13px', borderRadius: '6px', border: '1px solid #cbd5e1', outline: 'none' }}
        />
      </div>

      <table style={{ width: '100%', borderCollapse: 'collapse', tableLayout: 'fixed' }}>
        <thead>
          <tr style={{ backgroundColor: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
            <th style={{ padding: '12px 24px', textAlign: 'left', fontSize: '11px', fontWeight: '700', color: '#64748b', textTransform: 'uppercase' }}>Aluno</th>
            <th style={{ padding: '12px 24px', textAlign: 'left', fontSize: '11px', fontWeight: '700', color: '#64748b', textTransform: 'uppercase' }}>Matrícula</th>
            <th style={{ padding: '12px 24px', textAlign: 'left', fontSize: '11px', fontWeight: '700', color: '#64748b', textTransform: 'uppercase' }}>Modalidade</th>
            <th style={{ padding: '12px 24px', textAlign: 'left', fontSize: '11px', fontWeight: '700', color: '#64748b', textTransform: 'uppercase' }}>Data</th>
            <th style={{ padding: '12px 24px', textAlign: 'left', fontSize: '11px', fontWeight: '700', color: '#64748b', textTransform: 'uppercase' }}>Horário</th>
          </tr>
        </thead>
        <tbody>
          {reservasFiltradas.map((reserva) => (
            <tr key={reserva.id} style={{ borderBottom: '1px solid #f1f5f9', color: '#334155', fontSize: '14px' }}>
              <td style={{ padding: '16px 24px', fontWeight: '600', color: '#0f172a' }}>{reserva.nome}</td>
              <td style={{ padding: '16px 24px' }}>{reserva.matricula}</td>
              <td style={{ padding: '16px 24px' }}>{reserva.modalidade}</td>
              <td style={{ padding: '16px 24px' }}>{reserva.data}</td>
              <td style={{ padding: '16px 24px', fontWeight: '700', color: '#0ea5e9' }}>{reserva.horario}</td>
            </tr>
          ))}
          {reservasFiltradas.length === 0 && (
            <tr>
              <td colSpan="5" style={{ padding: '24px', textAlign: 'center', color: '#64748b' }}>Nenhuma reserva encontrada.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}