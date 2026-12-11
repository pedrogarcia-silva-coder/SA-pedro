import { useState } from "react";
import { useAlunos } from "../hooks/useAlunos";

const formularioInicial = {
  nome: "",
  email: "",
  data_nascimento: ""
};

export default function Alunos() {
  const {
    alunos,
    carregando,
    erro,
    adicionarAluno,
    editarAluno,
    removerAluno
  } = useAlunos();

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

  function iniciarEdicao(aluno) {
    setIdEdicao(aluno.id);

    setFormulario({
      nome: aluno.nome,
      email: aluno.email,
      data_nascimento: aluno.data_nascimento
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
        sucesso = await editarAluno(
          idEdicao,
          formulario
        );
      } else {
        sucesso = await adicionarAluno(formulario);
      }

      if (sucesso) {
        limparFormulario();
      }
    } finally {
      setSalvando(false);
    }
  }

  async function excluir(aluno) {
    const confirmou = window.confirm(
      `Deseja realmente excluir ${aluno.nome}?`
    );

    if (!confirmou) {
      return;
    }

    setSalvando(true);

    try {
      const sucesso = await removerAluno(aluno.id);

      if (sucesso && idEdicao === aluno.id) {
        limparFormulario();
      }
    } finally {
      setSalvando(false);
    }
  }

  return (
    <div>
      <h1>Alunos</h1>
      <p>Gerenciamento de alunos.</p>

      <div className="painel">
        <h2>
          {idEdicao !== null
            ? "Editar aluno"
            : "Cadastrar aluno"}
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
            <label htmlFor="data_nascimento">
              Data de nascimento
            </label>

            <input
              id="data_nascimento"
              type="date"
              name="data_nascimento"
              value={formulario.data_nascimento}
              onChange={alterarCampo}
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
        <h2>Alunos cadastrados</h2>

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
                  <th>Nascimento</th>
                  <th>Ações</th>
                </tr>
              </thead>

              <tbody>
                {alunos.map((aluno) => (
                  <tr key={aluno.id}>
                    <td>{aluno.id}</td>
                    <td>{aluno.nome}</td>
                    <td>{aluno.email}</td>
                    <td>
                      {aluno.data_nascimento
                        .split("-")
                        .reverse()
                        .join("/")}
                    </td>

                    <td>
                      <div className="acoes">
                        <button
                          className="botao-editar"
                          onClick={() =>
                            iniciarEdicao(aluno)
                          }
                          disabled={salvando}
                        >
                          Editar
                        </button>

                        <button
                          className="botao-excluir"
                          onClick={() => excluir(aluno)}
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

            {alunos.length === 0 && (
              <p>Nenhum aluno cadastrado.</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}