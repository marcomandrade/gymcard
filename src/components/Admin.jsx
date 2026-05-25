import React, { useState, useEffect } from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import Reservas from './Reservas'; 

const ALUNOS_INICIAIS_PADRAO = [
  { id: 1, nome: "Ana Costa", matricula: "20230047", curso: "Ciência da Computação", modalidade: "Musculação", horario: "08:00", validade: "—", status: "Pendente" },
  { id: 2, nome: "João Silva", matricula: "20230001", curso: "Eng. de Software", modalidade: "Futsal", validade: "12/2026", status: "Ativo" },
  { id: 3, nome: "Maria Lima", matricula: "20230018", curso: "Sistemas de Informação", modalidade: "Natação", validade: "06/2026", status: "Ativo" },
  { id: 4, nome: "Pedro Souza", matricula: "20230033", curso: "Eng. de Software", modalidade: "Basquete", validade: "01/2026", status: "Vencido" },
  { id: 5, nome: "Luiza Fernandes", matricula: "20230061", curso: "Ciência da Computação", modalidade: "Tênis", validade: "12/2026", status: "Ativo" }
];

const HISTORICO_ENTRADAS = [
  { id: 1, nome: "João Silva", matricula: "20230001", horario: "07:42", local: "Ginásio Principal", data: "Hoje, 23 de março" },
  { id: 2, nome: "Maria Lima", matricula: "20230018", horario: "08:15", local: "Ginásio Principal", data: "Hoje, 23 de março" },
  { id: 3, nome: "Luiza Fernandes", matricula: "20230061", horario: "09:30", local: "Sala de Musculação", data: "Hoje, 23 de março" },
  { id: 4, nome: "João Silva", matricula: "20230001", horario: "18:15", local: "Ginásio Principal", data: "Sexta, 20 de março" },
  { id: 5, nome: "Pedro Souza", matricula: "20230033", horario: "19:02", local: "Quadra Poliesportiva", data: "Sexta, 20 de março" }
];

const DADOS_GRAFICO_SEMANAL = [
  { dia: 'Seg', entradas: 154 }, 
  { dia: 'Ter', entradas: 172 }, 
  { dia: 'Qua', entradas: 121 },
  { dia: 'Qui', entradas: 165 }, 
  { dia: 'Sex', entradas: 108 }, 
  { dia: 'Sáb', entradas: 45 }
];

const DADOS_CURSOS = [
  { curso: "Ciência da Computação", alunos: 84, participacao: "45.9%" },
  { curso: "Engenharia de Software", alunos: 62, participacao: "33.8%" },
  { curso: "Sistemas de Informação", alunos: 37, participacao: "20.3%" }
];

const estilos = {
  cardPadrao: { backgroundColor: '#ffffff', padding: '20px', borderRadius: '12px', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', gap: '16px' },
  cardRelatorio: { backgroundColor: '#ffffff', padding: '20px', borderRadius: '12px', border: '1px solid #e2e8f0' },
  botaoMenu: { display: 'flex', alignItems: 'center', width: '100%', padding: '12px', border: 'none', borderRadius: '10px', fontWeight: '600', cursor: 'pointer', fontSize: '14px', textAlign: 'left' },
  tabelaCabecalho: { padding: '14px 24px', backgroundColor: '#f8fafc', color: '#64748b', fontWeight: '600', fontSize: '13px', textAlign: 'left' },
  tabelaCelula: { padding: '14px 24px', borderBottom: '1px solid #f1f5f9', fontSize: '13px', color: '#334155', textAlign: 'left' }
};

export default function Admin() {
  const [abaAtiva, setAbaAtiva] = useState('alunos'); 
  const [pesquisa, setPesquisa] = useState('');
  const [alunos, setAlunos] = useState(ALUNOS_INICIAIS_PADRAO);
  const [reservasRealTime, setReservasRealTime] = useState([]);

  const carregarReservasDoStorage = () => {
    const salvas = localStorage.getItem('listaReservas');
    if (salvas) {
      setReservasRealTime(JSON.parse(salvas));
    } else {
      setReservasRealTime([]);
    }
  };

  useEffect(() => {
    carregarReservasDoStorage();
  }, [abaAtiva]); 

  const aprovarAluno = (id) => {
    setAlunos(alunos.map(a => a.id === id ? { ...a, status: 'Ativo', validade: '12/2026' } : a));
  };

  const rejeitarAluno = (id) => {
    setAlunos(alunos.filter(a => a.id !== id));
  };

  const revogarAluno = (id) => {
    setAlunos(alunos.map(a => a.id === id ? { ...a, status: 'Vencido' } : a));
  };

  const aprovarReservaDinamica = (id) => {
    const atualizadas = reservasRealTime.map(res => 
      res.id === id ? { ...res, status: 'Aprovado' } : res
    );
    localStorage.setItem('listaReservas', JSON.stringify(atualizadas));
    setReservasRealTime(atualizadas);
    alert("Reserva de horário aprovada com sucesso!");
  };

  const rejeitarReservaDinamica = (id) => {
    const atualizadas = reservasRealTime.filter(res => res.id !== id);
    localStorage.setItem('listaReservas', JSON.stringify(atualizadas));
    setReservasRealTime(atualizadas);
    alert("Reserva de horário rejeitada.");
  };

  const fazerLogout = () => {
    localStorage.removeItem('usuarioLogado');
    window.location.reload();
  };

  const qtdAtivos = alunos.filter(a => a.status === 'Ativo').length;
  const reservasPendentesDoStorage = reservasRealTime.filter(r => r.status === 'Pendente');
  const qtdPendentesTotal = alunos.filter(a => a.status === 'Pendente').length + reservasPendentesDoStorage.length;
  const qtdVencidos = alunos.filter(a => a.status === 'Vencido').length;

  const alunosFiltrados = alunos
    .filter(a => abaAtiva === 'pendentes' ? a.status === 'Pendente' : true)
    .filter(a => a.nome.toLowerCase().includes(pesquisa.toLowerCase()) || a.matricula.includes(pesquisa));

  const reservasPendentesFiltradas = reservasPendentesDoStorage.filter(r =>
    r.nome.toLowerCase().includes(pesquisa.toLowerCase()) || r.matricula.includes(pesquisa)
  );

  const entradasFiltradas = HISTORICO_ENTRADAS.filter(e =>
    e.nome.toLowerCase().includes(pesquisa.toLowerCase()) || e.matricula.includes(pesquisa)
  );

  return (
    <div style={{ width: '100%', minHeight: '100vh', backgroundColor: '#f8fafc', fontFamily: 'system-ui, sans-serif', display: 'flex', flexDirection: 'column' }}>
      
      <header style={{ backgroundColor: '#0f172a', color: '#fff', padding: '0 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '65px' }}>
        <span style={{ fontWeight: '800', fontSize: '22px', color: '#06b6d4' }}>Gym<span style={{ color: '#fff' }}>Card</span> </span>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px', fontSize: '14px' }}>
          <span>Olá, <b>Coordenação</b></span>
          <button onClick={fazerLogout} style={{ backgroundColor: '#ef4444', color: '#fff', border: 'none', borderRadius: '6px', padding: '6px 12px', cursor: 'pointer', fontWeight: '600' }}>Sair</button>
        </div>
      </header>

      <div style={{ display: 'flex', flex: 1 }}>
        
        <aside style={{ width: '240px', backgroundColor: '#ffffff', borderRight: '1px solid #e2e8f0', padding: '24px 16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <button onClick={() => { setAbaAtiva('alunos'); setPesquisa(''); }} style={{ ...estilos.botaoMenu, backgroundColor: abaAtiva === 'alunos' ? '#f1f5f9' : 'transparent', color: '#0f172a' }}> Alunos</button>
          <button onClick={() => { setAbaAtiva('pendentes'); setPesquisa(''); }} style={{ ...estilos.botaoMenu, backgroundColor: abaAtiva === 'pendentes' ? '#fff7ed' : 'transparent', color: abaAtiva === 'pendentes' ? '#ea580c' : '#64748b', justifyContent: 'space-between' }}>
            <span> Pendentes</span>
            {qtdPendentesTotal > 0 && <span style={{ backgroundColor: '#f97316', color: '#fff', fontSize: '11px', padding: '2px 6px', borderRadius: '10px' }}>{qtdPendentesTotal}</span>}
          </button>
          <button onClick={() => { setAbaAtiva('reservas'); setPesquisa(''); }} style={{ ...estilos.botaoMenu, backgroundColor: abaAtiva === 'reservas' ? '#f1f5f9' : 'transparent', color: '#0f172a' }}> Reservas</button>
          <button onClick={() => { setAbaAtiva('relatorios'); setPesquisa(''); }} style={{ ...estilos.botaoMenu, backgroundColor: abaAtiva === 'relatorios' ? '#f1f5f9' : 'transparent', color: '#0f172a' }}> Relatórios</button>
          <button onClick={() => { setAbaAtiva('entradas'); setPesquisa(''); }} style={{ ...estilos.botaoMenu, backgroundColor: abaAtiva === 'entradas' ? '#f1f5f9' : 'transparent', color: '#0f172a' }}> Entradas</button>
        </aside>

        <main style={{ flex: 1, padding: '32px 40px' }}>
          
          <div style={{ marginBottom: '24px' }}>
            <h1 style={{ fontSize: '24px', color: '#0f172a', margin: '0 0 4px 0' }}>
              {abaAtiva === 'alunos' && 'Painel Administrativo'}
              {abaAtiva === 'pendentes' && 'Solicitações de Cadastro e Reservas'}
              {abaAtiva === 'reservas' && 'Controle de Reservas de Horários'}
              {abaAtiva === 'relatorios' && 'Relatórios e Indicadores Gerais'}
              {abaAtiva === 'entradas' && 'Registro de Entradas'}
            </h1>
          </div>

          {abaAtiva === 'relatorios' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px' }}>
                <div style={estilos.cardRelatorio}>
                  <div style={{ fontSize: '12px', color: '#64748b', fontWeight: '600' }}>MÉDIA DE ACESSOS / DIA</div>
                  <div style={{ fontSize: '24px', fontWeight: '700', color: '#0f172a', marginTop: '6px' }}>142 alunos</div>
                </div>
                <div style={estilos.cardRelatorio}>
                  <div style={{ fontSize: '12px', color: '#64748b', fontWeight: '600' }}>HORÁRIO DE PICO</div>
                  <div style={{ fontSize: '24px', fontWeight: '700', color: '#06b6d4', marginTop: '6px' }}>18h - 20h</div>
                </div>
                <div style={estilos.cardRelatorio}>
                  <div style={{ fontSize: '12px', color: '#64748b', fontWeight: '600' }}>ACESSOS ESTE MÊS</div>
                  <div style={{ fontSize: '24px', fontWeight: '700', color: '#10b981', marginTop: '6px' }}>4.820</div>
                </div>
                <div style={estilos.cardRelatorio}>
                  <div style={{ fontSize: '12px', color: '#64748b', fontWeight: '600' }}>TAXA DE RENOVAÇÃO</div>
                  <div style={{ fontSize: '24px', fontWeight: '700', color: '#f59e0b', marginTop: '6px' }}>94.2%</div>
                </div>
              </div>

              <div style={{ backgroundColor: '#ffffff', borderRadius: '12px', border: '1px solid #e2e8f0', padding: '20px' }}>
                <h4 style={{ margin: '0 0 16px 0', fontSize: '14px', color: '#334155' }}>Frequência por Dia da Semana</h4>
                <div style={{ width: '100%', height: 240 }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={DADOS_GRAFICO_SEMANAL}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} />
                      <XAxis dataKey="dia" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="entradas" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div style={{ backgroundColor: '#ffffff', borderRadius: '12px', border: '1px solid #e2e8f0', overflow: 'hidden' }}>
                <div style={{ padding: '16px 20px', borderBottom: '1px solid #e2e8f0' }}>
                  <h4 style={{ margin: 0, fontSize: '14px', color: '#334155' }}>Distribuição de Alunos Frequentes por Curso</h4>
                </div>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr>
                      <th style={estilos.tabelaCabecalho}>CURSO</th>
                      <th style={estilos.tabelaCabecalho}>ALUNOS REGISTRADOS</th>
                      <th style={{ ...estilos.tabelaCabecalho, textAlign: 'center' }}>PARTICIPAÇÃO %</th>
                    </tr>
                  </thead>
                  <tbody>
                    {DADOS_CURSOS.map((item, index) => (
                      <tr key={index}>
                        <td style={estilos.tabelaCelula}><b>{item.curso}</b></td>
                        <td style={estilos.tabelaCelula}>{item.alunos} alunos</td>
                        <td style={{ ...estilos.tabelaCelula, color: '#3b82f6', fontWeight: '700', textAlign: 'center' }}>{item.participacao}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {abaAtiva === 'entradas' && (
            <div style={{ backgroundColor: '#ffffff', borderRadius: '12px', border: '1px solid #e2e8f0', overflow: 'hidden' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr>
                    <th style={estilos.tabelaCabecalho}>ALUNO</th>
                    <th style={estilos.tabelaCabecalho}>MATRÍCULA</th>
                    <th style={estilos.tabelaCabecalho}>LOCAL</th>
                    <th style={{ ...estilos.tabelaCabecalho, textAlign: 'center' }}>HORÁRIO</th>
                  </tr>
                </thead>
                <tbody>
                  {entradasFiltradas.map(e => (
                    <tr key={e.id}>
                      <td style={estilos.tabelaCelula}><b>{e.nome}</b></td>
                      <td style={estilos.tabelaCelula}>{e.matricula}</td>
                      <td style={estilos.tabelaCelula}>{e.local}</td>
                      <td style={{ ...estilos.tabelaCelula, color: '#06b6d4', fontWeight: '700', textAlign: 'center' }}>{e.horario}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {abaAtiva === 'reservas' && (
            <Reservas pesquisa={pesquisa} setPesquisa={setPesquisa} estilos={estilos} />
          )}

          {(abaAtiva === 'alunos' || abaAtiva === 'pendentes') && (
            <>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '24px' }}>
                <div style={estilos.cardPadrao}>
                  <div>
                    <div style={{ fontSize: '12px', color: '#64748b' }}>Alunos ativos</div>
                    <div style={{ fontSize: '20px', fontWeight: '700' }}>{qtdAtivos}</div>
                  </div>
                </div>

                <div style={{ 
                  ...estilos.cardPadrao, 
                  backgroundColor: abaAtiva === 'pendentes' ? '#fff7ed' : '#ffffff', 
                  borderColor: abaAtiva === 'pendentes' ? '#f97316' : '#e2e8f0',
                  borderWidth: abaAtiva === 'pendentes' ? '2px' : '1px'
                }}>
                  <div>
                    <div style={{ fontSize: '12px', color: abaAtiva === 'pendentes' ? '#ea580c' : '#64748b', fontWeight: '600' }}>Pendentes</div>
                    <div style={{ fontSize: '20px', fontWeight: '700', color: abaAtiva === 'pendentes' ? '#ea580c' : '#0f172a' }}>{qtdPendentesTotal}</div>
                  </div>
                </div>

                <div style={estilos.cardPadrao}>
                  <div>
                    <div style={{ fontSize: '12px', color: '#64748b' }}>Vencidos</div>
                    <div style={{ fontSize: '20px', fontWeight: '700' }}>{qtdVencidos}</div>
                  </div>
                </div>
              </div>

              <div style={{ backgroundColor: '#ffffff', borderRadius: '12px', border: '1px solid #e2e8f0', overflow: 'hidden' }}>
                <div style={{ padding: '16px 24px', borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h3 style={{ margin: 0, fontSize: '15px' }}>{abaAtiva === 'pendentes' ? 'Pedidos Aguardando Revisão' : 'Lista de Alunos'}</h3>
                  <input 
                    type="text" 
                    placeholder="Buscar aluno..." 
                    value={pesquisa}
                    onChange={(e) => setPesquisa(e.target.value)}
                    style={{ padding: '6px 12px', fontSize: '13px', borderRadius: '6px', border: '1px solid #cbd5e1', outline: 'none' }}
                  />
                </div>

                <table style={{ width: '100%', borderCollapse: 'collapse', tableLayout: 'fixed' }}>
                  <thead>
                    <tr>
                      <th style={{ ...estilos.tabelaCabecalho, width: '22%' }}>ALUNO</th>
                      <th style={{ ...estilos.tabelaCabecalho, width: '13%' }}>MATRÍCULA</th>
                      <th style={{ ...estilos.tabelaCabecalho, width: '25%' }}>CURSO</th>
                      <th style={{ ...estilos.tabelaCabecalho, width: '15%' }}>MODALIDADE</th>
                      <th style={{ ...estilos.tabelaCabecalho, width: '12%', textAlign: 'center' }}>STATUS</th>
                      <th style={{ ...estilos.tabelaCabecalho, width: '13%', textAlign: 'center' }}>AÇÕES</th>
                    </tr>
                  </thead>
                  <tbody>
                    {/* Renderiza as reservas vindas do aluno pendentes de aprovação */}
                    {abaAtiva === 'pendentes' && reservasPendentesFiltradas.map(res => (
                      <tr key={res.id}>
                        <td style={estilos.tabelaCelula}><b>{res.nome}</b> <span style={{fontSize: '11px', color:'#0ea5e9', display:'block'}}>📅 Horário: {res.horario}</span></td>
                        <td style={estilos.tabelaCelula}>{res.matricula}</td>
                        <td style={estilos.tabelaCelula}>{res.curso}</td>
                        <td style={{ ...estilos.tabelaCelula, color: '#0ea5e9', fontWeight: '600' }}> {/* <-- Cor alterada para o mesmo azul padrão */}
                          {res.modalidade}
                        </td>
                        <td style={{ ...estilos.tabelaCelula, textAlign: 'center' }}>
                          <span style={{ padding: '4px 8px', borderRadius: '6px', fontSize: '11px', fontWeight: '600', backgroundColor: '#fef3c7', color: '#b45309' }}> {/* <-- Badge padronizada para Pendente */}
                            Pendente
                          </span>
                        </td>
                        <td style={{ ...estilos.tabelaCelula, textAlign: 'center' }}>
                          <div style={{ display: 'flex', gap: '6px', justifyContent: 'center' }}>
                            <button onClick={() => aprovarReservaDinamica(res.id)} style={{ backgroundColor: '#16a34a', color: '#fff', border: 'none', padding: '4px 10px', borderRadius: '4px', cursor: 'pointer', fontSize: '12px', fontWeight: '600' }}>Aceitar</button>
                            <button onClick={() => rejeitarReservaDinamica(res.id)} style={{ backgroundColor: '#fee2e2', color: '#dc2626', border: 'none', padding: '4px 10px', borderRadius: '4px', cursor: 'pointer', fontSize: '12px' }}>Recusar</button>
                          </div>
                        </td>
                      </tr>
                    ))}

                    {/* Renderiza a lista de alunos padrão */}
                    {alunosFiltrados.map(aluno => (
                      <tr key={aluno.id}>
                        <td style={estilos.tabelaCelula}>
                          <b>{aluno.nome}</b>
                          {abaAtiva === 'pendentes' && aluno.horario && (
                            <span style={{fontSize: '11px', color:'#0ea5e9', display:'block'}}>📅 Horário: {aluno.horario}</span>
                          )}
                        </td>
                        <td style={estilos.tabelaCelula}>{aluno.matricula}</td>
                        <td style={estilos.tabelaCelula}>{aluno.curso}</td>
                        <td style={{ ...estilos.tabelaCelula, color: '#0ea5e9', fontWeight: '600' }}>
                          {aluno.modalidade || "Musculação"}
                        </td>
                        <td style={{ ...estilos.tabelaCelula, textAlign: 'center' }}>
                          <span style={{ 
                            padding: '4px 8px', borderRadius: '6px', fontSize: '11px', fontWeight: '600',
                            backgroundColor: aluno.status === 'Ativo' ? '#dcfce7' : aluno.status === 'Pendente' ? '#fef3c7' : '#fee2e2',
                            color: aluno.status === 'Ativo' ? '#15803d' : aluno.status === 'Pendente' ? '#b45309' : '#b91c1c',
                          }}>
                            {aluno.status}
                          </span>
                        </td>
                        <td style={{ ...estilos.tabelaCelula, textAlign: 'center' }}>
                          {aluno.status === 'Pendente' ? (
                            <div style={{ display: 'flex', gap: '6px', justifyContent: 'center' }}>
                              <button onClick={() => aprovarAluno(aluno.id)} style={{ backgroundColor: '#16a34a', color: '#fff', border: 'none', padding: '4px 10px', borderRadius: '4px', cursor: 'pointer', fontSize: '12px' }}>Aprovar</button>
                              <button onClick={() => rejeitarAluno(aluno.id)} style={{ backgroundColor: '#fee2e2', color: '#dc2626', border: 'none', padding: '4px 10px', borderRadius: '4px', cursor: 'pointer', fontSize: '12px' }}>Rejeitar</button>
                            </div>
                          ) : (
                            <button onClick={() => revogarAluno(aluno.id)} style={{ backgroundColor: '#f1f5f9', color: '#dc2626', border: 'none', padding: '4px 10px', borderRadius: '4px', cursor: 'pointer', fontSize: '12px' }}>Revogar</button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}

        </main>
      </div>
    </div>
  );
}