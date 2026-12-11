import { useDashboard } from "../hooks/useDashboard";
import CardIndicador from "../components/CardIndicador";

export default function Dashboard() {
  const {
    dados,
    carregando,
    erro,
    carregarDashboard
  } = useDashboard();

  if (carregando) {
    return <p>Carregando dashboard...</p>;
  }

  if (erro) {
    return (
      <div>
        <h1>Dashboard</h1>

        <div className="mensagem-erro">
          {erro}
        </div>

        <button
          className="botao-primario"
          onClick={carregarDashboard}
        >
          Tentar novamente
        </button>
      </div>
    );
  }

  if (!dados) {
    return null;
  }

  const maiorTurma = Math.max(
    1,
    ...dados.alunosPorTurma.map((turma) => turma.total)
  );

  return (
    <div>
      <h1>Dashboard</h1>
      <p>Visão geral do Sistema de Gestão Escolar.</p>

      <div className="indicadores">
        <CardIndicador
          titulo="Alunos"
          valor={dados.totalAlunos}
          cor="#2563eb"
        />

        <CardIndicador
          titulo="Professores"
          valor={dados.totalProfessores}
          cor="#16a34a"
        />

        <CardIndicador
          titulo="Turmas"
          valor={dados.totalTurmas}
          cor="#9333ea"
        />

        <CardIndicador
          titulo="Matrículas"
          valor={dados.totalMatriculas}
          cor="#ea580c"
        />
      </div>

      <div className="painel">
        <h2>Alunos por turma</h2>

        {dados.alunosPorTurma.length === 0 && (
          <p>Nenhuma turma cadastrada.</p>
        )}

        {dados.alunosPorTurma.map((turma) => (
          <div
            className="grafico-item"
            key={turma.id}
          >
            <div className="grafico-legenda">
              <span>
                {turma.nome} - {turma.ano_letivo}
              </span>

              <strong>{turma.total}</strong>
            </div>

            <div className="grafico-fundo">
              <div
                className="grafico-barra"
                style={{
                  width: `${
                    (turma.total / maiorTurma) * 100
                  }%`
                }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="painel">
        <h2>Últimas matrículas</h2>

        <div className="tabela-container">
          <table className="tabela">
            <thead>
              <tr>
                <th>Aluno</th>
                <th>Turma</th>
                <th>Ano letivo</th>
                <th>Data da matrícula</th>
              </tr>
            </thead>

            <tbody>
              {dados.ultimasMatriculas.map((matricula) => (
                <tr key={matricula.id}>
                  <td>{matricula.alunos?.nome}</td>
                  <td>{matricula.turmas?.nome}</td>
                  <td>{matricula.turmas?.ano_letivo}</td>
                  <td>
                    {matricula.data_matricula
                      .split("-")
                      .reverse()
                      .join("/")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {dados.ultimasMatriculas.length === 0 && (
            <p>Nenhuma matrícula cadastrada.</p>
          )}
        </div>
      </div>
    </div>
  );
}