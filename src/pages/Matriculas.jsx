import { useState } from "react";
import { useMatriculas } from "../hooks/useMatriculas";
import { useAlunos } from "../hooks/useAlunos";
import { useTurmas } from "../hooks/useTurmas";

function criarFormularioInicial() {
  const hoje = new Date();

  const ano = hoje.getFullYear();
  const mes = String(hoje.getMonth() + 1).padStart(2, "0");
  const dia = String(hoje.getDate()).padStart(2, "0");

  return {
    aluno_id: "",
    turma_id: "",
    data_matricula: `${ano}-${mes}-${dia}`
  };
}

export default function Matriculas() {
  const {
    matriculas,
    carregando,
    erro,
    adicionarMatricula,
    editarMatricula,
    removerMatricula
  } = useMatriculas();

  const {
    alunos,
    carregando: carregandoAlunos,
    erro: erroAlunos
  } = useAlunos();

  const {
    turmas,
    carregando: carregandoTurmas,
    erro: erroTurmas
  } = useTurmas();

  const [formulario, setFormulario] =
    useState(criarFormularioInicial);

  const [salvando, setSalvando] = useState(false);
  const [idEdicao, setIdEdicao] = useState(null);

  function alterarCampo(event) {
    const { name, value } = event.target;

    setFormulario((anterior) => ({
      ...anterior,
      [name]: value
    }));
  }

  function iniciarEdicao(matricula) {
    setIdEdicao(matricula.id);

    setFormulario({
      aluno_id: matricula.aluno_id,
      turma_id: matricula.turma_id,
      data_matricula: matricula.data_matricula
    });
  }

  function limparFormulario() {
    setFormulario(criarFormularioInicial());
    setIdEdicao(null);
  }

  async function salvar(event) {
    event.preventDefault();
    setSalvando(true);

    const matricula = {
      aluno_id: Number(formulario.aluno_id),
      turma_id: Number(formulario.turma_id),
      data_matricula: formulario.data_matricula
    };

    try {
      let sucesso;

      if (idEdicao !== null) {
        sucesso = await editarMatricula(
          idEdicao,
          matricula
        );
      } else {
        sucesso = await adicionarMatricula(matricula);
      }

      if (sucesso) {
        limparFormulario();
      }
    } finally {
      setSalvando(false);
    }
  }

  async function excluir(matricula) {
    const confirmou = window.confirm(
      `Deseja excluir a matrícula de ${matricula.alunos?.nome}?`
    );

    if (!confirmou) {
      return;
    }

    setSalvando(true);

    try {
      const sucesso = await removerMatricula(matricula.id);

      if (sucesso && idEdicao === matricula.id) {
        limparFormulario();
      }
    } finally {
      setSalvando(false);
    }
  }

  return (
    <div>
      <h1>Matrículas</h1>
      <p>Gerenciamento de matrículas.</p>

      <div className="painel">
        <h2>
          {idEdicao !== null
            ? "Editar matrícula"
            : "Cadastrar matrícula"}
        </h2>

        <form onSubmit={salvar}>
          <div className="campo">
            <label htmlFor="aluno_id">Aluno</label>

            <select
              id="aluno_id"
              name="aluno_id"
              value={formulario.aluno_id}
              onChange={alterarCampo}
              disabled={carregandoAlunos || salvando}
              required
            >
              <option value="">
                {carregandoAlunos
                  ? "Carregando alunos..."
                  : "Selecione um aluno"}
              </option>

              {alunos.map((aluno) => (
                <option key={aluno.id} value={aluno.id}>
                  {aluno.nome}
                </option>
              ))}
            </select>
          </div>

          <div className="campo">
            <label htmlFor="turma_id">Turma</label>

            <select
              id="turma_id"
              name="turma_id"
              value={formulario.turma_id}
              onChange={alterarCampo}
              disabled={carregandoTurmas || salvando}
              required
            >
              <option value="">
                {carregandoTurmas
                  ? "Carregando turmas..."
                  : "Selecione uma turma"}
              </option>

              {turmas.map((turma) => (
                <option key={turma.id} value={turma.id}>
                  {turma.nome} - {turma.ano_letivo}
                </option>
              ))}
            </select>
          </div>

          <div className="campo">
            <label htmlFor="data_matricula">
              Data da matrícula
            </label>

            <input
              id="data_matricula"
              type="date"
              name="data_matricula"
              value={formulario.data_matricula}
              onChange={alterarCampo}
              disabled={salvando}
              required
            />
          </div>

          <div className="acoes">
            <button
              className="botao-primario"
              type="submit"
              disabled={
                salvando ||
                carregandoAlunos ||
                carregandoTurmas ||
                alunos.length === 0 ||
                turmas.length === 0 ||
                Boolean(erroAlunos) ||
                Boolean(erroTurmas)
              }
            >
              {salvando
                ? "Salvando..."
                : idEdicao !== null
                  ? "Salvar alterações"
                  : "Matricular"}
            </button>

            {idEdicao !== null && (
              <button
                className="botao-secundario"
                type="button"
                onClick={limparFormulario}
                disabled={salvando}
              >
                Cancelar
              </button>
            )}
          </div>
        </form>
      </div>

      {(erro || erroAlunos || erroTurmas) && (
        <div className="mensagem-erro">
          {erro || erroAlunos || erroTurmas}
        </div>
      )}

      <div className="painel">
        <h2>Matrículas cadastradas</h2>

        {carregando ? (
          <p>Carregando...</p>
        ) : (
          <div className="tabela-container">
            <table className="tabela">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Aluno</th>
                  <th>Turma</th>
                  <th>Ano letivo</th>
                  <th>Data da matrícula</th>
                  <th>Ações</th>
                </tr>
              </thead>

              <tbody>
                {matriculas.map((matricula) => (
                  <tr key={matricula.id}>
                    <td>{matricula.id}</td>
                    <td>{matricula.alunos?.nome}</td>
                    <td>{matricula.turmas?.nome}</td>
                    <td>{matricula.turmas?.ano_letivo}</td>

                    <td>
                      {matricula.data_matricula
                        .split("-")
                        .reverse()
                        .join("/")}
                    </td>

                    <td>
                      <div className="acoes">
                        <button
                          className="botao-editar"
                          onClick={() =>
                            iniciarEdicao(matricula)
                          }
                          disabled={salvando}
                        >
                          Editar
                        </button>

                        <button
                          className="botao-excluir"
                          onClick={() =>
                            excluir(matricula)
                          }
                          disabled={salvando}
                        >
                          Excluir
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {matriculas.length === 0 && (
              <p>Nenhuma matrícula cadastrada.</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}