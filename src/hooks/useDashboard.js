import { useState, useEffect, useCallback } from "react";
import { buscarDashboard } from "../services/dashboardService";

export function useDashboard() {
  const [dados, setDados] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  const carregarDashboard = useCallback(async () => {
    setCarregando(true);
    setErro(null);

    try {
      const resultado = await buscarDashboard();
      setDados(resultado);
    } catch (error) {
      setErro(error.message);
    } finally {
      setCarregando(false);
    }
  }, []);

  useEffect(() => {
    carregarDashboard();
  }, [carregarDashboard]);

  return {
    dados,
    carregando,
    erro,
    carregarDashboard
  };
}