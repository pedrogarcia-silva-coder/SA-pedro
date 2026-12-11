import { useState, useEffect, useCallback } from "react";

import {
  listarTurmas,
  cadastrarTurma,
  atualizarTurma,
  excluirTurma
} from "../services/turmaService";

export function useTurmas() {
  const [turmas, setTurmas] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  const carregarTurmas = useCallback(async () => {
    setCarregando(true);
    setErro(null);

    try {
      const dados = await listarTurmas();
      setTurmas(dados);
    } catch (error) {
      setErro(error.message);
    } finally {
      setCarregando(false);
    }
  }, []);

  async function adicionarTurma(turma) {
    setErro(null);

    try {
      await cadastrarTurma(turma);
      await carregarTurmas();
      return true;
    } catch (error) {
      setErro(error.message);
      return false;
    }
  }

  async function editarTurma(id, turma) {
    setErro(null);

    try {
      await atualizarTurma(id, turma);
      await carregarTurmas();
      return true;
    } catch (error) {
      setErro(error.message);
      return false;
    }
  }

  async function removerTurma(id) {
    setErro(null);

    try {
      await excluirTurma(id);
      await carregarTurmas();
      return true;
    } catch (error) {
      setErro(error.message);
      return false;
    }
  }

  useEffect(() => {
    carregarTurmas();
  }, [carregarTurmas]);

  return {
    turmas,
    carregando,
    erro,
    adicionarTurma,
    editarTurma,
    removerTurma
  };
}