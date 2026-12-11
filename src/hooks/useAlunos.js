import { useState, useEffect, useCallback } from "react";

import {
  listarAlunos,
  cadastrarAluno,
  atualizarAluno,
  excluirAluno
} from "../services/alunoService";

export function useAlunos() {
  const [alunos, setAlunos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  const carregarAlunos = useCallback(async () => {
    setCarregando(true);
    setErro(null);

    try {
      const dados = await listarAlunos();
      setAlunos(dados);
    } catch (error) {
      setErro(error.message);
    } finally {
      setCarregando(false);
    }
  }, []);

  async function adicionarAluno(aluno) {
    setErro(null);

    try {
      await cadastrarAluno(aluno);
      await carregarAlunos();
      return true;
    } catch (error) {
      setErro(error.message);
      return false;
    }
  }

  async function editarAluno(id, aluno) {
    setErro(null);

    try {
      await atualizarAluno(id, aluno);
      await carregarAlunos();
      return true;
    } catch (error) {
      setErro(error.message);
      return false;
    }
  }

  async function removerAluno(id) {
    setErro(null);

    try {
      await excluirAluno(id);
      await carregarAlunos();
      return true;
    } catch (error) {
      setErro(error.message);
      return false;
    }
  }

  useEffect(() => {
    carregarAlunos();
  }, [carregarAlunos]);

  return {
    alunos,
    carregando,
    erro,
    adicionarAluno,
    editarAluno,
    removerAluno
  };
}