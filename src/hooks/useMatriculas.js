import { useState, useEffect, useCallback } from "react";

import {
  listarMatriculas,
  cadastrarMatricula,
  atualizarMatricula,
  excluirMatricula
} from "../services/matriculaService";

export function useMatriculas() {
  const [matriculas, setMatriculas] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  const carregarMatriculas = useCallback(async () => {
    setCarregando(true);
    setErro(null);

    try {
      const dados = await listarMatriculas();
      setMatriculas(dados);
    } catch (error) {
      setErro(error.message);
    } finally {
      setCarregando(false);
    }
  }, []);

  async function adicionarMatricula(matricula) {
    setErro(null);

    try {
      await cadastrarMatricula(matricula);
      await carregarMatriculas();
      return true;
    } catch (error) {
      setErro(error.message);
      return false;
    }
  }

  async function editarMatricula(id, matricula) {
    setErro(null);

    try {
      await atualizarMatricula(id, matricula);
      await carregarMatriculas();
      return true;
    } catch (error) {
      setErro(error.message);
      return false;
    }
  }

  async function removerMatricula(id) {
    setErro(null);

    try {
      await excluirMatricula(id);
      await carregarMatriculas();
      return true;
    } catch (error) {
      setErro(error.message);
      return false;
    }
  }

  useEffect(() => {
    carregarMatriculas();
  }, [carregarMatriculas]);

  return {
    matriculas,
    carregando,
    erro,
    adicionarMatricula,
    editarMatricula,
    removerMatricula
  };
}