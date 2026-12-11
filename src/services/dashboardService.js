import { supabase } from "./supabase";

export async function buscarDashboard() {
  const [
    alunos,
    professores,
    turmas,
    matriculas,
    alunosPorTurma,
    ultimasMatriculas
  ] = await Promise.all([
    supabase
      .from("alunos")
      .select("*", { count: "exact", head: true }),

    supabase
      .from("professores")
      .select("*", { count: "exact", head: true }),

    supabase
      .from("turmas")
      .select("*", { count: "exact", head: true }),

    supabase
      .from("matriculas")
      .select("*", { count: "exact", head: true }),

    supabase
      .from("turmas")
      .select(`
        id,
        nome,
        ano_letivo,
        matriculas (count)
      `)
      .order("nome"),

    supabase
      .from("matriculas")
      .select(`
        id,
        data_matricula,
        alunos (nome),
        turmas (nome, ano_letivo)
      `)
      .order("data_matricula", { ascending: false })
      .order("id", { ascending: false })
      .limit(5)
  ]);

  const resultados = [
    alunos,
    professores,
    turmas,
    matriculas,
    alunosPorTurma,
    ultimasMatriculas
  ];

  for (const resultado of resultados) {
    if (resultado.error) {
      throw new Error(resultado.error.message);
    }
  }

  return {
    totalAlunos: alunos.count,
    totalProfessores: professores.count,
    totalTurmas: turmas.count,
    totalMatriculas: matriculas.count,

    alunosPorTurma: alunosPorTurma.data.map((turma) => ({
      id: turma.id,
      nome: turma.nome,
      ano_letivo: turma.ano_letivo,
      total: turma.matriculas[0]?.count ?? 0
    })),

    ultimasMatriculas: ultimasMatriculas.data
  };
}