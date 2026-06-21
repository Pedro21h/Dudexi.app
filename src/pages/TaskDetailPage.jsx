import { Link, useParams } from "react-router-dom";
import { getTaskById } from "../data/tasksStore";

export default function TaskDetailPage() {
  const { id } = useParams();
  const task = getTaskById(id);

  if (!task) {
    return (
      <section>
        <p>Tarefa nao encontrada.</p>
        <Link to="/tarefas">Voltar para lista</Link>
      </section>
    );
  }

  const historico = [...(task.historico ?? [])].sort(
    (a, b) => new Date(a.criadoEm) - new Date(b.criadoEm)
  );

  return (
    <section className="task-detail">
      <div className="row">
        <h2>{task.titulo}</h2>
        <div className="detail-actions">
          <Link to={`/tarefas/${id}/editar`}>Editar</Link>
          <Link to="/tarefas">Voltar</Link>
        </div>
      </div>

      <p className="task-status-line">
        <span className="badge">{task.concluida ? "Concluida" : "Pendente"}</span>
      </p>

      <div className="task-body">
        {task.descricao ? (
          <p className="task-description">{task.descricao}</p>
        ) : (
          <p className="muted">Sem descricao.</p>
        )}
      </div>

      <section className="history-section" aria-labelledby="history-heading">
        <h3 id="history-heading">Historico da tarefa</h3>
        {historico.length === 0 ? (
          <p className="muted">Nenhum evento registado.</p>
        ) : (
          <ul className="history-list">
            {historico.map((item) => (
              <li key={item.id}>
                <time dateTime={item.criadoEm}>
                  {new Date(item.criadoEm).toLocaleString()}
                </time>
                <span>{item.texto}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </section>
  );
}
