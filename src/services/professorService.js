import { supabase } from "./supabase";

export async function listarProfessores() {
  const { data, error } = await supabase
    .from("professores")
    .select("*")
    .order("nome");

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

export async function cadastrarProfessor(professor) {
  const { error } = await supabase
    .from("professores")
    .insert(professor);

  if (error) {
    throw new Error(error.message);
  }
}

export async function atualizarProfessor(id, professor) {
  const { error } = await supabase
    .from("professores")
    .update(professor)
    .eq("id", id);

  if (error) {
    throw new Error(error.message);
  }
}

export async function excluirProfessor(id) {
  const { error } = await supabase
    .from("professores")
    .delete()
    .eq("id", id);

  if (error) {
    throw new Error(error.message);
  }
}