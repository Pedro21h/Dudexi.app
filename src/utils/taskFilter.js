/**
 * Pesquisa por titulo ou descricao (case-insensitive).
 * @param {{ titulo?: string; descricao?: string }} task
 * @param {string} query
 */
export function taskMatchesQuery(task, query) {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  const titulo = (task.titulo ?? "").toLowerCase();
  const descricao = (task.descricao ?? "").toLowerCase();
  return titulo.includes(q) || descricao.includes(q);
}
