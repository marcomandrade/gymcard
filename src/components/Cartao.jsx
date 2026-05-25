import React, { useEffect, useState } from 'react';
import Historico from './Historico';
import Notificacoes from './Notificacoes';
import Perfil from './Perfil';
import Suporte from './Suporte';

export default function Cartao() {
  const [aluno, setAluno] = useState(null);
  const [abaAtiva, setAbaAtiva] = useState('cartao');
  
  // Estados para o formulário de reserva
  const [modalidade, setModalidade] = useState('');
  const [horario, setHorario] = useState('');
  const [carregando, setCarregando] = useState(false);

  useEffect(() => {
    const dadosSalvos = localStorage.getItem('usuarioLogado');
    if (dadosSalvos) {
      setAluno(JSON.parse(dadosSalvos));
    }
  }, []);

  const lidarComLogout = () => {
    localStorage.removeItem('usuarioLogado');
    window.location.reload();
  };

const handleAgendar = (e) => {
  e.preventDefault();

  if (!modalidade || !horario) {
    alert("Por favor, selecione a modalidade e o horário!");
    return;
  }

  setCarregando(true);

  setTimeout(() => {
    try {
      const novaReserva = {
        id: Date.now(), 
        nome: aluno.nome || "Aluno Conectado",
        matricula: aluno.matricula || "20230001",
        curso: aluno.curso || "Ciência da Computação", // Importante para a tabela de pendentes
        modalidade: modalidade,
        data: "Hoje, 23 de março", 
        horario: horario,
        status: "Pendente" // <-- Agora toda reserva nasce pendente!
      };

      const reservasExistentes = localStorage.getItem('listaReservas');
      const listaAtualizada = reservasExistentes ? JSON.parse(reservasExistentes) : [];
      
      listaAtualizada.unshift(novaReserva);
      localStorage.setItem('listaReservas', JSON.stringify(listaAtualizada));

      alert(`Solicitação de reserva para ${modalidade} enviada! Aguarde a aprovação da coordenação.`);
      
      setModalidade('');
      setHorario('');
    } catch (erro) {
      console.error("Erro ao salvar reserva:", erro);
      alert("Erro local ao efetuar a reserva.");
    } finally {
      setCarregando(false);
    }
  }, 600);
};
  if (!aluno) {
    return <div style={{ padding: '40px', fontFamily: 'sans-serif' }}>Carregando...</div>;
  }

  const renderConteudoDireita = () => {
    switch (abaAtiva) {
      case 'historico': return <Historico />;
      case 'notificacoes': return <Notificacoes />;
      case 'perfil': return <Perfil />;
      case 'suporte': return <Suporte />;
      case 'cartao':
      default:
        return (
          <main style={{ flex: 1, padding: '40px', boxSizing: 'border-box' }}>
            <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
              
              <header style={{ marginBottom: '35px' }}>
                <h1 style={{ fontSize: '28px', color: '#111827', fontWeight: 'bold', margin: '0 0 6px 0' }}>Meu Cartão</h1>
                <p style={{ color: '#6b7280', margin: 0, fontSize: '14px' }}>Apresente o QR Code na entrada do ginásio para liberar o acesso</p>
              </header>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '24px', marginBottom: '35px' }}>
                <div style={{ backgroundColor: '#ffffff', padding: '24px', borderRadius: '16px', border: '1px solid #e5e7eb' }}>
                  <div style={{ fontSize: '11px', fontWeight: '700', color: '#9ca3af', textTransform: 'uppercase', marginBottom: '10px' }}>Status do Acesso</div>
                  <div style={{ fontSize: '26px', fontWeight: 'bold', color: '#111827' }}>
                    {aluno.status || "ATIVO"}
                  </div>
                  <div style={{ fontSize: '13px', color: '#10b981', fontWeight: '500', marginTop: '6px' }}>Válido até {aluno.validade_cartao || "12/2026"}</div>
                </div>

                <div style={{ backgroundColor: '#ffffff', padding: '24px', borderRadius: '16px', border: '1px solid #e5e7eb' }}>
                  <div style={{ fontSize: '11px', fontWeight: '700', color: '#9ca3af', textTransform: 'uppercase', marginBottom: '10px' }}>Entradas este mês</div>
                  <div style={{ fontSize: '26px', fontWeight: 'bold', color: '#111827' }}>14</div>
                  <div style={{ fontSize: '13px', color: '#0f766e', fontWeight: '500', marginTop: '6px' }}>+3 que o mês passado</div>
                </div>

                <div style={{ backgroundColor: '#ffffff', padding: '24px', borderRadius: '16px', border: '1px solid #e5e7eb' }}>
                  <div style={{ fontSize: '11px', fontWeight: '700', color: '#9ca3af', textTransform: 'uppercase', marginBottom: '10px' }}>Última Entrada</div>
                  <div style={{ fontSize: '26px', fontWeight: 'bold', color: '#111827' }}>Hoje</div>
                  <div style={{ fontSize: '13px', color: '#4b5563', fontWeight: '500', marginTop: '6px' }}>07:42 · Ginásio Principal</div>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '30px' }}>
                <div style={{ backgroundColor: '#ffffff', padding: '32px', borderRadius: '16px', border: '1px solid #e5e7eb', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <div style={{ alignSelf: 'flex-start', fontSize: '15px', fontWeight: '700', color: '#374151', marginBottom: '24px' }}>Cartão Digital</div>
                  
                  <div style={{ width: '100%', background: 'linear-gradient(135deg, #0f766e 0%, #115e59 100%)', borderRadius: '20px', padding: '24px', color: '#ffffff' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                      <span style={{ fontWeight: 'bold', fontSize: '18px' }}>Gym<span style={{ color: '#2dd4bf' }}>Card</span></span>
                      <span style={{ fontSize: '11px', backgroundColor: 'rgba(45, 212, 191, 0.2)', color: '#2dd4bf', padding: '4px 10px', borderRadius: '9999px', fontWeight: '700' }}> {aluno.status || "ATIVO"}</span>
                    </div>
                    
                    <div style={{ backgroundColor: '#ffffff', width: '120px', height: '120px', borderRadius: '14px', margin: '0 auto 24px auto', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '12px', boxSizing: 'border-box' }}>
                      <div style={{ width: '96px', height: '96px', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '6px' }}>
                        {[1,0,1,1,1,1,0,1,0,1,1,0,1,0,0,1].map((v, i) => <div key={i} style={{ backgroundColor: v ? '#111827' : 'transparent', borderRadius: '2px' }}></div>)}
                      </div>
                    </div>

                    <div style={{ fontSize: '20px', fontWeight: '700', marginBottom: '18px', textAlign: 'center' }}>{aluno.nome}</div>
                    
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', borderTop: '1px solid rgba(255,255,255,0.15)', paddingTop: '14px' }}>
                      <div><span>Matrícula</span><div style={{ fontWeight: '700', fontSize: '12px' }}>{aluno.matricula || "20230001"}</div></div>
                      <div><span>Válido até</span><div style={{ fontWeight: '700', fontSize: '12px' }}>{aluno.validade_cartao || "12/2026"}</div></div>
                      <div><span>Modalidade</span><div style={{ fontWeight: '700', fontSize: '12px' }}>Musculação</div></div>
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
                  {/* COMPONENTE HISTÓRICO DE ACESSOS */}
                  <div style={{ backgroundColor: '#ffffff', padding: '32px', borderRadius: '16px', border: '1px solid #e5e7eb' }}>
                    <div style={{ fontSize: '15px', fontWeight: '700', color: '#374151', marginBottom: '24px' }}>Últimos Acessos</div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: '16px', borderBottom: '1px solid #f3f4f6' }}>
                        <div>
                          <div style={{ fontWeight: '600', fontSize: '14px', color: '#111827' }}>Ginásio Principal</div>
                          <div style={{ fontSize: '12px', color: '#9ca3af', marginTop: '2px' }}>Hoje, 23 de maio</div>
                        </div>
                        <span style={{ color: '#0f766e', fontWeight: '700', fontSize: '15px' }}>07:42</span>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: '16px', borderBottom: '1px solid #f3f4f6' }}>
                        <div>
                          <div style={{ fontWeight: '600', fontSize: '14px', color: '#111827' }}>Ginásio Principal</div>
                          <div style={{ fontSize: '12px', color: '#9ca3af', marginTop: '2px' }}>Quinta, 21 de maio</div>
                        </div>
                        <span style={{ color: '#4b5563', fontWeight: '700', fontSize: '15px' }}>18:15</span>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <div>
                          <div style={{ fontWeight: '600', fontSize: '14px', color: '#111827' }}>Piscina Olímpica</div>
                          <div style={{ fontSize: '12px', color: '#9ca3af', marginTop: '2px' }}>Terça, 19 de maio</div>
                        </div>
                        <span style={{ color: '#4b5563', fontWeight: '700', fontSize: '15px' }}>14:30</span>
                      </div>
                    </div>
                  </div>

                  {/* FORMULÁRIO DE AGENDAMENTO DE HORÁRIOS */}
                  <div style={{ backgroundColor: '#ffffff', padding: '32px', borderRadius: '16px', border: '1px solid #e5e7eb' }}>
                    <div style={{ fontSize: '15px', fontWeight: '700', color: '#374151', marginBottom: '20px' }}>Agendar Horário</div>
                    
                    <form onSubmit={handleAgendar} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                        <label style={{ fontSize: '13px', fontWeight: '600', color: '#4b5563' }}>Modalidade</label>
                        <select 
                          value={modalidade} 
                          onChange={(e) => setModalidade(e.target.value)}
                          style={{ padding: '10px', borderRadius: '8px', border: '1px solid #d1d5db', fontSize: '14px', backgroundColor: '#fff', color: '#111827', outline: 'none' }}
                        >
                          <option value="">Selecione uma atividade</option>
                          <option value="Futsal">Futsal</option>
                          <option value="Tênis">Tênis</option>
                          <option value="Natação">Natação</option>
                          <option value="Basquete">Basquete</option>
                          <option value="Musculação">Musculação</option>
                        </select>
                      </div>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                        <label style={{ fontSize: '13px', fontWeight: '600', color: '#4b5563' }}>Horário</label>
                        <select 
                          value={horario} 
                          onChange={(e) => setHorario(e.target.value)}
                          style={{ padding: '10px', borderRadius: '8px', border: '1px solid #d1d5db', fontSize: '14px', backgroundColor: '#fff', color: '#111827', outline: 'none' }}
                        >
                          <option value="">Escolha um horário</option>
                          <option value="08:00">08:00</option>
                          <option value="10:30">10:30</option>
                          <option value="14:00">14:00</option>
                          <option value="17:15">17:15</option>
                          <option value="19:00">19:00</option>
                        </select>
                      </div>

                      <button 
                        type="submit" 
                        disabled={carregando}
                        style={{ 
                          backgroundColor: carregando ? '#9ca3af' : '#0f766e', 
                          color: '#fff', 
                          border: 'none', 
                          padding: '12px', 
                          borderRadius: '8px', 
                          fontWeight: '600', 
                          fontSize: '14px', 
                          cursor: carregando ? 'not-allowed' : 'pointer',
                          transition: 'background-color 0.2s',
                          marginTop: '4px'
                        }}
                      >
                        {carregando ? 'Agendando...' : 'Confirmar Reserva'}
                      </button>
                    </form>
                  </div>
                </div>

              </div>

            </div>
          </main>
        );
    }
  };

  return (
    <div style={{ display: 'flex', width: '100%', minHeight: '100vh', backgroundColor: '#f3f4f6', fontFamily: 'sans-serif' }}>
      
      <aside style={{ width: '260px', backgroundColor: '#ffffff', borderRight: '1px solid #e5e7eb', padding: '24px', display: 'flex', flexDirection: 'column', gap: '24px', boxSizing: 'border-box' }}>
        <div>
          <div style={{ color: '#0d9488', fontWeight: 'bold', fontSize: '22px' }}>Gym<span style={{ color: '#111827' }}>Card</span></div>
        </div>
        
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
          <span style={{ fontSize: '11px', fontWeight: 'bold', color: '#9ca3af', textTransform: 'uppercase' }}>Menu</span>
          
          {['cartao', 'historico', 'notificacoes', 'perfil'].map((aba) => {
            const rotulos = { cartao: ' Meu Cartão', historico: ' Histórico', notificacoes: ' Notificações', perfil: ' Perfil' };
            const ativa = abaAtiva === aba;
            return (
              <button 
                key={aba}
                onClick={() => setAbaAtiva(aba)}
                style={{ display: 'flex', alignItems: 'center', gap: '10px', width: '100%', padding: '12px', backgroundColor: ativa ? '#e6f4f1' : 'transparent', color: ativa ? '#0f766e' : '#4b5563', border: 'none', borderRadius: '8px', fontWeight: ativa ? '600' : '400', textAlign: 'left', cursor: 'pointer', fontSize: '14px' }}
              >
                {rotulos[aba]}
              </button>
            );
          })}
          
          <span style={{ fontSize: '11px', fontWeight: 'bold', color: '#9ca3af', textTransform: 'uppercase', marginTop: '16px' }}>Institucional</span>
          <button 
            onClick={() => setAbaAtiva('suporte')}
            style={{ display: 'flex', alignItems: 'center', gap: '10px', width: '100%', padding: '12px', backgroundColor: abaAtiva === 'suporte' ? '#e6f4f1' : 'transparent', color: abaAtiva === 'suporte' ? '#0f766e' : '#4b5563', border: 'none', borderRadius: '8px', fontWeight: abaAtiva === 'suporte' ? '600' : '400', textAlign: 'left', cursor: 'pointer', fontSize: '14px' }}
          >
             Suporte
          </button>
        </nav>

        <div style={{ borderTop: '1px solid #f3f4f6', paddingTop: '16px' }}>
          <button 
            onClick={lidarComLogout}
            style={{ display: 'flex', alignItems: 'center', gap: '10px', width: '100%', padding: '12px', backgroundColor: '#fef2f2', color: '#dc2626', border: '1px solid #fee2e2', borderRadius: '8px', fontWeight: '600', textAlign: 'left', cursor: 'pointer', fontSize: '14px' }}
          >
            Sair da Conta
          </button>
        </div>
      </aside>

      {renderConteudoDireita()}

    </div>
  );
}