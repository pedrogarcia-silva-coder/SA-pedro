import { useState } from "react";
import { useProfessores } from "../hooks/useProfessores";

const formularioInicial = {
  nome: "",
  email: "",
  especialidade: ""
};

export default function Professores() {
  const {
    professores,
    carregando,
    erro,
    adicionarProfessor,
    editarProfessor,
    removerProfessor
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

  function iniciarEdicao(professor) {
    setIdEdicao(professor.id);

    setFormulario({
      nome: professor.nome,
      email: professor.email,
      especialidade: professor.especialidade
    });
  }

  function limparFormulario() {
    setFormulario(formularioInicial);
    setIdEdicao(null);
  }

  async function salvar(event) {
    event.preventDefault();
    setSalvando(true);

    try {
      let sucesso;

      if (idEdicao !== null) {
        sucesso = await editarProfessor(
          idEdicao,
          formulario
        );
      } else {
        sucesso = await adicionarProfessor(formulario);
      }

      if (sucesso) {
        limparFormulario();
      }
    } finally {
      setSalvando(false);
    }
  }

  async function excluir(professor) {
    const confirmou = window.confirm(
      `Deseja realmente excluir ${professor.nome}?`
    );

    if (!confirmou) {
      return;
    }

    setSalvando(true);

    try {
      const sucesso = await removerProfessor(professor.id);

      if (sucesso && idEdicao === professor.id) {
        limparFormulario();
      }
    } finally {
      setSalvando(false);
    }
  }

  return (
    <div>
      <h1>Professores</h1>
      <p>Gerenciamento de professores.</p>

      <div className="painel">
        <h2>
          {idEdicao !== null
            ? "Editar professor"
            : "Cadastrar professor"}
        </h2>

        <form onSubmit={salvar}>
          <div className="campo">
            <label htmlFor="nome">Nome</label>
            <input
              id="nome"
              type="text"
              name="nome"
              value={formulario.nome}
              onChange={alterarCampo}
              maxLength={150}
              required
            />
          </div>

          <div className="campo">
            <label htmlFor="email">E-mail</label>
            <input
              id="email"
              type="email"
              name="email"
              value={formulario.email}
              onChange={alterarCampo}
              maxLength={150}
              required
            />
          </div>

          <div className="campo">
            <label htmlFor="especialidade">
              Especialidade
            </label>

            <input
              id="especialidade"
              type="text"
              name="especialidade"
              value={formulario.especialidade}
              onChange={alterarCampo}
              maxLength={100}
              required
            />
          </div>

          <div className="acoes">
            <button
              className="botao-primario"
              type="submit"
              disabled={salvando}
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

      {erro && (
        <div className="mensagem-erro">
          {erro}
        </div>
      )}

      <div className="painel">
        <h2>Professores cadastrados</h2>

        {carregando ? (
          <p>Carregando...</p>
        ) : (
          <div className="tabela-container">
            <table className="tabela">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Nome</th>
                  <th>E-mail</th>
                  <th>Especialidade</th>
                  <th>Ações</th>
                </tr>
              </thead>

              <tbody>
                {professores.map((professor) => (
                  <tr key={professor.id}>
                    <td>{professor.id}</td>
                    <td>{professor.nome}</td>
                    <td>{professor.email}</td>
                    <td>{professor.especialidade}</td>

                    <td>
                      <div className="acoes">
                        <button
                          className="botao-editar"
                          onClick={() =>
                            iniciarEdicao(professor)
                          }
                          disabled={salvando}
                        >
                          Editar
                        </button>

                        <button
                          className="botao-excluir"
                          onClick={() =>
                            excluir(professor)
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

            {professores.length === 0 && (
              <p>Nenhum professor cadastrado.</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}