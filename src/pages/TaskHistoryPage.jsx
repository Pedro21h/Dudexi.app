import { Link } from "react-router-dom";
import { listAllHistoricoEntries } from "../data/tasksStore";

export default function TaskHistoryPage() {
  const entries = listAllHistoricoEntries();

  return (
    <section>
      <div className="row">
        <h2>Historico de tarefas</h2>
        <Link to="/tarefas">Voltar</Link>
      </div>

      <p className="muted intro-hist">
        Eventos de todas as tarefas, do mais recente para o mais antigo.
      </p>

      {entries.length === 0 ? (
        <p>Nenhum evento ainda. Crie ou edite tarefas para ver o historico aqui.</p>
      ) : (
        <ul className="history-list history-list-global">
          {entries.map((item) => (
            <li key={`${item.taskId}-${item.id}`}>
              <time dateTime={item.criadoEm}>
                {new Date(item.criadoEm).toLocaleString()}
              </time>
              <span className="history-event-text">{item.texto}</span>
              <Link className="history-task-link" to={`/tarefas/${item.taskId}`}>
                {item.taskTitulo}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
