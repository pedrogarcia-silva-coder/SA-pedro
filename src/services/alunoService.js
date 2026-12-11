import { supabase } from "./supabase";

export async function listarAlunos() {
  const { data, error } = await supabase
    .from("alunos")
    .select("*")
    .order("nome");

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

export async function cadastrarAluno(aluno) {
  const { error } = await supabase
    .from("alunos")
    .insert(aluno);

  if (error) {
    throw new Error(error.message);
  }
}

export async function atualizarAluno(id, aluno) {
  const { error } = await supabase
    .from("alunos")
    .update(aluno)
    .eq("id", id);

  if (error) {
    throw new Error(error.message);
  }
}

export async function excluirAluno(id) {
  const { error } = await supabase
    .from("alunos")
    .delete()
    .eq("id", id);

  if (error) {
    throw new Error(error.message);
  }
}