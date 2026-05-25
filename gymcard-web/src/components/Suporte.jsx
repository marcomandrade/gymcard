import React, { useState } from 'react';

export default function Suporte() {
  const [aberto, setAberto] = useState(null);

  const faqs = [
    {
      id: 1,
      pergunta: 'Como renovar a validade do meu GymCard?',
      resposta: 'Para renovar o seu acesso, basta enviar o seu comprovante de matrícula atualizado para o e-mail da secretaria ou apresentar o documento PDF diretamente na coordenação do ginásio.'
    },
    {
      id: 2,
      pergunta: 'O QR Code do meu cartão virtual muda?',
      resposta: 'Não, o QR Code é fixo e gerado com base na sua matrícula institucional. Ele serve como identificação permanente na catraca.'
    },
    {
      id: 3,
      pergunta: 'Esqueci de passar o cartão na saída, tem problema?',
      resposta: 'O sistema registra o acesso principalmente na entrada. No entanto, registrar a saída ajuda a coordenação a monitorar a lotação do ginásio em tempo real.'
    },
    {
      id: 4,
      pergunta: 'Quais são os horários de funcionamento?',
      resposta: 'O ginásio funciona de segunda a sexta-feira, das 06h às 22h, e aos sábados, das 08h às 14h.'
    }
  ];

  const alternarFaq = (id) => {
    setAberto(aberto === id ? null : id);
  };

  return (
    <div style={{ flex: 1, padding: '40px', fontFamily: 'sans-serif' }}>
      <header style={{ marginBottom: '30px' }}>
        <h1 style={{ fontSize: '28px', color: '#111827', fontWeight: 'bold', margin: '0 0 5px 0' }}>Suporte e Ajuda</h1>
        <p style={{ color: '#6b7280', margin: 0, fontSize: '14px' }}>Tire suas dúvidas ou entre em contato com a nossa equipe</p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
        
        <div>
          <h2 style={{ fontSize: '18px', color: '#111827', fontWeight: '600', marginBottom: '16px' }}>Perguntas Frequentes</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {faqs.map((faq) => (
              <div key={faq.id} style={{ backgroundColor: '#ffffff', borderRadius: '12px', border: '1px solid #e5e7eb', overflow: 'hidden' }}>
                <button 
                  onClick={() => alternarFaq(faq.id)}
                  style={{ width: '100%', padding: '18px 20px', backgroundColor: 'transparent', border: 'none', textAlign: 'left', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', fontWeight: '600', color: '#111827', fontSize: '15px' }}
                >
                  {faq.pergunta}
                  <span style={{ color: '#0d9488', fontSize: '18px' }}>{aberto === faq.id ? '−' : '+'}</span>
                </button>
                
                {aberto === faq.id && (
                  <div style={{ padding: '0 20px 18px 20px', color: '#4b5563', fontSize: '14px', lineHeight: '1.6' }}>
                    {faq.resposta}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 style={{ fontSize: '18px', color: '#111827', fontWeight: '600', marginBottom: '16px' }}>Canais de Contato</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            
            <div style={{ backgroundColor: '#ffffff', padding: '20px', borderRadius: '12px', border: '1px solid #e5e7eb', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{ fontSize: '24px' }}>✉️</span>
              <div>
                <div style={{ fontSize: '12px', color: '#9ca3af', fontWeight: 'bold' }}>E-mail da Secretaria</div>
                <div style={{ fontSize: '14px', color: '#111827', fontWeight: '500' }}>suporte.ginasio@universidade.edu.br</div>
              </div>
            </div>

            <div style={{ backgroundColor: '#ffffff', padding: '20px', borderRadius: '12px', border: '1px solid #e5e7eb', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{ fontSize: '24px' }}>📍</span>
              <div>
                <div style={{ fontSize: '12px', color: '#9ca3af', fontWeight: 'bold' }}>Atendimento Presencial</div>
                <div style={{ fontSize: '14px', color: '#111827', fontWeight: '500' }}>Bloco Esportivo · Sala 102</div>
                <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '2px' }}>Segunda a Sexta · 08h às 21h</div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}