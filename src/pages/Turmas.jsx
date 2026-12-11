import { useState } from "react";
import { useTurmas } from "../hooks/useTurmas";
import { useProfessores } from "../hooks/useProfessores";

const formularioInicial = {
  nome: "",
  ano_letivo: new Date().getFullYear(),
  professor_id: ""
};

export default function Turmas() {
  const {
    turmas,
    carregando,
    erro,
    adicionarTurma,
    editarTurma,
    removerTurma
  } = useTurmas();

  const {
    professores,
    carregando: carregandoProfessores,
    erro: erroProfessores
  } = useProfessores();

  const [formulario, setFormulario] =
    useState(formularioInicial);

  const [salvando, setSalvando] = useState(false);
  const [idEdicao, setIdEdicao] = useState(null);

  function alterarCampo(event) {
    const { name, value } = event.target;

    setFormulario((anterior) => ({
      ...anterior,
      [name]: value
    }));
  }

  function iniciarEdicao(turma) {
    setIdEdicao(turma.id);

    setFormulario({
      nome: turma.nome,
      ano_letivo: turma.ano_letivo,
      professor_id: turma.professor_id
    });
  }

  function limparFormulario() {
    setFormulario(formularioInicial);
    setIdEdicao(null);
  }

  async function salvar(event) {
    event.preventDefault();
    setSalvando(true);

    const turma = {
      nome: formulario.nome.trim(),
      ano_letivo: Number(formulario.ano_letivo),
      professor_id: Number(formulario.professor_id)
    };

    try {
      let sucesso;

      if (idEdicao !== null) {
        sucesso = await editarTurma(idEdicao, turma);
      } else {
        sucesso = await adicionarTurma(turma);
      }

      if (sucesso) {
        limparFormulario();
      }
    } finally {
      setSalvando(false);
    }
  }

  async function excluir(turma) {
    const confirmou = window.confirm(
      `Deseja realmente excluir ${turma.nome}?`
    );

    if (!confirmou) {
      return;
    }

    setSalvando(true);

    try {
      const sucesso = await removerTurma(turma.id);

      if (sucesso && idEdicao === turma.id) {
        limparFormulario();
      }
    } finally {
      setSalvando(false);
    }
  }

  return (
    <div>
      <h1>Turmas</h1>
      <p>Gerenciamento de turmas.</p>

      <div className="painel">
        <h2>
          {idEdicao !== null
            ? "Editar turma"
            : "Cadastrar turma"}
        </h2>

        <form onSubmit={salvar}>
          <div className="campo">
            <label htmlFor="nome">Nome da turma</label>
            <input
              id="nome"
              type="text"
              name="nome"
              value={formulario.nome}
              onChange={alterarCampo}
              maxLength={100}
              required
            />
          </div>

          <div className="campo">
            <label htmlFor="ano_letivo">
              Ano letivo
            </label>

            <input
              id="ano_letivo"
              type="number"
              name="ano_letivo"
              value={formulario.ano_letivo}
              onChange={alterarCampo}
              min={2000}
              max={2100}
              required
            />
          </div>

          <div className="campo">
            <label htmlFor="professor_id">
              Professor responsável
            </label>

            <select
              id="professor_id"
              name="professor_id"
              value={formulario.professor_id}
              onChange={alterarCampo}
              disabled={carregandoProfessores}
              required
            >
              <option value="">
                {carregandoProfessores
                  ? "Carregando professores..."
                  : "Selecione um professor"}
              </option>

              {professores.map((professor) => (
                <option
                  key={professor.id}
                  value={professor.id}
                >
                  {professor.nome}
                </option>
              ))}
            </select>
          </div>

          <div className="acoes">
            <button
              className="botao-primario"
              type="submit"
              disabled={
                salvando ||
                carregandoProfessores ||
                professores.length === 0 ||
                Boolean(erroProfessores)
              }
            >
              {salvando
                ? "Salvando..."
                : idEdicao !== null
                  ? "Salvar alterações"
                  : "Cadastrar"}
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

      {(erro || erroProfessores) && (
        <div className="mensagem-erro">
          {erro || erroProfessores}
        </div>
      )}

      <div className="painel">
        <h2>Turmas cadastradas</h2>

        {carregando ? (
          <p>Carregando...</p>
        ) : (
          <div className="tabela-container">
            <table className="tabela">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Turma</th>
                  <th>Ano letivo</th>
                  <th>Professor</th>
                  <th>Ações</th>
                </tr>
              </thead>

              <tbody>
                {turmas.map((turma) => (
                  <tr key={turma.id}>
                    <td>{turma.id}</td>
                    <td>{turma.nome}</td>
                    <td>{turma.ano_letivo}</td>
                    <td>{turma.professores?.nome}</td>

                    <td>
                      <div className="acoes">
                        <button
                          className="botao-editar"
                          onClick={() =>
                            iniciarEdicao(turma)
                          }
                          disabled={salvando}
                        >
                          Editar
                        </button>

                        <button
                          className="botao-excluir"
                          onClick={() => excluir(turma)}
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

            {turmas.length === 0 && (
              <p>Nenhuma turma cadastrada.</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}