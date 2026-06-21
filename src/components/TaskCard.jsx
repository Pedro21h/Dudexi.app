/**
 * Card de uma tarefa na listagem; conteudo extra (botoes, links) via children na coluna .meta.
 */
export default function TaskCard({ task, statusLabel, className = "", children }) {
  return (
    <li className={`task-card ${className}`.trim()}>
      <div>
        <h3>{task.titulo}</h3>
        {task.descricao ? <p>{task.descricao}</p> : null}
      </div>
      <div className="meta">
        <span>{statusLabel}</span>
        {children}
      </div>
    </li>
  );
}
