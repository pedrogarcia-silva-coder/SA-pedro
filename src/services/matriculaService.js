import { supabase } from "./supabase";

export async function listarMatriculas() {
  const { data, error } = await supabase
    .from("matriculas")
    .select(`
      id,
      aluno_id,
      turma_id,
      data_matricula,
      alunos (
        id,
        nome
      ),
      turmas (
        id,
        nome,
        ano_letivo
      )
    `)
    .order("data_matricula", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

export async function cadastrarMatricula(matricula) {
  const { error } = await supabase
    .from("matriculas")
    .insert(matricula);

  if (error) {
    throw new Error(error.message);
  }
}

export async function atualizarMatricula(id, matricula) {
  const { error } = await supabase
    .from("matriculas")
    .update(matricula)
    .eq("id", id);

  if (error) {
    throw new Error(error.message);
  }
}

export async function excluirMatricula(id) {
  const { error } = await supabase
    .from("matriculas")
    .delete()
    .eq("id", id);

  if (error) {
    throw new Error(error.message);
  }
}