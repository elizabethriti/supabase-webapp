import { supabase } from './supabase.js'

// Where the todos are kept.
// These functions save and load todos in the Supabase database.
// Each person only gets their own todos because the database checks who is signed in.

export async function listTodos() {
  const { data, error } = await supabase
    .from('todos')
    .select('*')
    .order('created_at', { ascending: true })
  if (error) throw error
  return data
}

export async function addTodo(title) {
  const { data, error } = await supabase
    .from('todos')
    .insert({ title })
    .select()
    .single()
  if (error) throw error
  return data
}

export async function updateTodo(id, changes) {
  const { error } = await supabase.from('todos').update(changes).eq('id', id)
  if (error) throw error
}

export async function deleteTodo(id) {
  const { error } = await supabase.from('todos').delete().eq('id', id)
  if (error) throw error
}
