import { supabase } from "./supabase";

export async function listarTurmas() {
  const { data, error } = await supabase
    .from("turmas")
    .select(`
      id,
      nome,
      ano_letivo,
      professor_id,
      professores (
        id,
        nome
      )
    `)
    .order("nome");

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

export async function cadastrarTurma(turma) {
  const { error } = await supabase
    .from("turmas")
    .insert(turma);

  if (error) {
    throw new Error(error.message);
  }
}

export async function atualizarTurma(id, turma) {
  const { error } = await supabase
    .from("turmas")
    .update(turma)
    .eq("id", id);

  if (error) {
    throw new Error(error.message);
  }
}

export async function excluirTurma(id) {
  const { error } = await supabase
    .from("turmas")
    .delete()
    .eq("id", id);

  if (error) {
    throw new Error(error.message);
  }
}