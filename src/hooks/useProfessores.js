import { useState, useEffect, useCallback } from "react";

import {
  listarProfessores,
  cadastrarProfessor,
  atualizarProfessor,
  excluirProfessor
} from "../services/professorService";

export function useProfessores() {
  const [professores, setProfessores] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  const carregarProfessores = useCallback(async () => {
    setCarregando(true);
    setErro(null);

    try {
      const dados = await listarProfessores();
      setProfessores(dados);
    } catch (error) {
      setErro(error.message);
    } finally {
      setCarregando(false);
    }
  }, []);

  async function adicionarProfessor(professor) {
    setErro(null);

    try {
      await cadastrarProfessor(professor);
      await carregarProfessores();
      return true;
    } catch (error) {
      setErro(error.message);
      return false;
    }
  }

  async function editarProfessor(id, professor) {
    setErro(null);

    try {
      await atualizarProfessor(id, professor);
      await carregarProfessores();
      return true;
    } catch (error) {
      setErro(error.message);
      return false;
    }
  }

  async function removerProfessor(id) {
    setErro(null);

    try {
      await excluirProfessor(id);
      await carregarProfessores();
      return true;
    } catch (error) {
      setErro(error.message);
      return false;
    }
  }

  useEffect(() => {
    carregarProfessores();
  }, [carregarProfessores]);

  return {
    professores,
    carregando,
    erro,
    adicionarProfessor,
    editarProfessor,
    removerProfessor
  };
}