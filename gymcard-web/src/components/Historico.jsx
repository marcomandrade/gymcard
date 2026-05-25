import React, { useEffect, useState } from 'react';

export default function Historico() {
  const [aluno, setAluno] = useState(null);

  useEffect(() => {
    const dadosSalvos = localStorage.getItem('usuarioLogado');
    if (dadosSalvos) {
      setAluno(JSON.parse(dadosSalvos));
    }
  }, []);

  const acessos = [
    { id: 1, data: '23 de março de 2026', hora: '07:42', local: 'Ginásio Principal', status: 'Permitido' },
    { id: 2, data: '20 de março de 2026', hora: '18:15', local: 'Ginásio Principal', status: 'Permitido' },
    { id: 3, data: '18 de março de 2026', hora: '07:30', local: 'Ginásio Principal', status: 'Permitido' },
    { id: 4, data: '16 de março de 2026', hora: '19:00', local: 'Anexo de Musculação', status: 'Permitido' },
    { id: 5, data: '13 de março de 2026', hora: '08:05', local: 'Ginásio Principal', status: 'Permitido' },
  ];

  if (!aluno) return null;

  return (
    <div style={{ flex: 1, padding: '40px' }}>
      <header style={{ marginBottom: '30px' }}>
        <h1 style={{ fontSize: '28px', color: '#111827', fontWeight: 'bold', margin: '0 0 5px 0' }}>Histórico de Acessos</h1>
        <p style={{ color: '#6b7280', margin: 0, fontSize: '14px' }}>Consulte os seus dias e horários de entrada no ginásio</p>
      </header>

      <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', border: '1px solid #e5e7eb', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '14px' }}>
          <thead>
            <tr style={{ backgroundColor: '#f9fafb', borderBottom: '1px solid #e5e7eb', color: '#6b7280', fontWeight: '600' }}>
              <th style={{ padding: '16px 24px' }}>Data</th>
              <th style={{ padding: '16px 24px' }}>Horário</th>
              <th style={{ padding: '16px 24px' }}>Local da Entrada</th>
              <th style={{ padding: '16px 24px' }}>Status</th>
            </tr>
          </thead>
          <tbody>
            {acessos.map((acesso) => (
              <tr key={acesso.id} style={{ borderBottom: '1px solid #f3f4f6', color: '#374151' }}>
                <td style={{ padding: '16px 24px', fontWeight: '500' }}>{acesso.data}</td>
                <td style={{ padding: '16px 24px' }}>{acesso.hora}</td>
                <td style={{ padding: '16px 24px' }}>{acesso.local}</td>
                <td style={{ padding: '16px 24px' }}>
                  <span style={{ backgroundColor: '#ecfdf5', color: '#065f46', padding: '4px 12px', borderRadius: '9999px', fontSize: '12px', fontWeight: '600' }}>
                    {acesso.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}