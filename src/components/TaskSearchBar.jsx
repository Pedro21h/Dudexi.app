/**
 * Campo de pesquisa partilhado nas listagens (filtra por texto).
 */
export default function TaskSearchBar({ value, onChange, id = "task-search" }) {
  return (
    <div className="search-bar">
      <label htmlFor={id}>Pesquisar</label>
      <input
        id={id}
        type="search"
        name="q"
        placeholder="Titulo ou descricao..."
        autoComplete="off"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
