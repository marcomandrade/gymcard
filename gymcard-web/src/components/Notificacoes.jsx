import React from 'react';

export default function Notificacoes() {
  const avisos = [
    {
      id: 1,
      titulo: 'Manutenção Preventiva - Área de Musculação',
      mensagem: 'Atenção alunos, a área de musculação passará por manutenção neste sábado (23/05) das 14h às 18h. Os demais espaços funcionarão normalmente.',
      data: 'Hoje · 10:30',
      tipo: 'alerta',
      lida: false
    },
    {
      id: 2,
      titulo: 'Renovação de Matrícula 2026.1',
      mensagem: 'Prazo final para envio do comprovante de matrícula atualizado. Evite o bloco da sua carteirinha digital na catraca.',
      data: 'Ontem · 14:15',
      tipo: 'info',
      lida: false
    },
    {
      id: 3,
      titulo: 'Horário Especial de Feriado',
      mensagem: 'Informamos que no próximo feriado o complexo esportivo funcionará em regime de plantão, das 08h às 12h.',
      data: '15 de maio de 2026',
      tipo: 'info',
      lida: true
    }
  ];

  return (
    <div style={{ flex: 1, padding: '40px' }}>
      <header style={{ marginBottom: '30px' }}>
        <h1 style={{ fontSize: '28px', color: '#111827', fontWeight: 'bold', margin: '0 0 5px 0' }}>Notificações</h1>
        <p style={{ color: '#6b7280', margin: 0, fontSize: '14px' }}>Fique por dentro dos avisos e comunicados do ginásio</p>
      </header>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {avisos.map((aviso) => (
          <div 
            key={aviso.id} 
            style={{ 
              backgroundColor: '#ffffff', 
              padding: '20px', 
              borderRadius: '12px', 
              border: '1px solid #e5e7eb',
              borderLeft: aviso.tipo === 'alerta' ? '4px solid #f59e0b' : '4px solid #0d9488',
              position: 'relative'
            }}
          >
            {!aviso.lida && (
              <span style={{ position: 'absolute', top: '20px', right: '20px', width: '8px', height: '8px', backgroundColor: '#3b82f6', borderRadius: '50%' }}></span>
            )}
            
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '6px' }}>
              <span style={{ fontSize: '16px' }}>{aviso.tipo === 'alerta' ? '⚠️' : '📢'}</span>
              <h3 style={{ margin: 0, fontSize: '16px', fontWeight: '600', color: '#111827' }}>{aviso.titulo}</h3>
            </div>
            
            <p style={{ margin: '0 0 12px 0', fontSize: '14px', color: '#4b5563', lineHeight: '1.5' }}>{aviso.mensagem}</p>
            <span style={{ fontSize: '12px', color: '#9ca3af' }}>{aviso.data}</span>
          </div>
        ))}
      </div>
    </div>
  );
}