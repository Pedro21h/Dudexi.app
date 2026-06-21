import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import TaskCard from "../components/TaskCard";
import TaskSearchBar from "../components/TaskSearchBar";
import { listTasks, updateTask } from "../data/tasksStore";
import { taskMatchesQuery } from "../utils/taskFilter";

export default function TasksListPage() {
  const [tasks, setTasks] = useState(() => listTasks());
  const [query, setQuery] = useState("");

  const pending = tasks.filter((t) => !t.concluida);
  const completedCount = tasks.filter((t) => t.concluida).length;

  const filteredPending = useMemo(
    () => pending.filter((t) => taskMatchesQuery(t, query)),
    [pending, query]
  );

  function handleToggleConcluida(task) {
    updateTask(task.id, { concluida: !task.concluida });
    setTasks(listTasks());
  }

  return (
    <section>
      <div className="row">
        <h2>Tarefas</h2>
        <Link className="button" to="/tarefas/nova">
          Nova tarefa
        </Link>
      </div>

      {tasks.length === 0 ? (
        <p>Nenhuma tarefa ainda.</p>
      ) : pending.length === 0 ? (
        <p className="empty-pending">
          Nenhuma tarefa pendente.
          {completedCount > 0 ? (
            <>
              {" "}
              <Link to="/tarefas/concluidas">Ver {completedCount} concluida(s)</Link>
            </>
          ) : null}
        </p>
      ) : (
        <>
          <TaskSearchBar value={query} onChange={setQuery} id="task-search-home" />

          {filteredPending.length === 0 ? (
            <p className="search-empty">
              Nenhuma tarefa pendente corresponde a &quot;{query.trim()}&quot;.
            </p>
          ) : (
            <ul className="task-cards">
              {filteredPending.map((task) => (
                <TaskCard key={task.id} task={task} statusLabel="Pendente">
                  <button
                    type="button"
                    className="button-concluir"
                    onClick={() => handleToggleConcluida(task)}
                  >
                    Concluir
                  </button>
                  <Link to={`/tarefas/${task.id}`}>Abrir</Link>
                  <Link to={`/tarefas/${task.id}/editar`}>Editar</Link>
                </TaskCard>
              ))}
            </ul>
          )}

          {completedCount > 0 ? (
            <p className="completed-hint">
              <Link to="/tarefas/concluidas">
                {completedCount} tarefa(s) concluida(s) — ver lista
              </Link>
            </p>
          ) : null}
        </>
      )}
    </section>
  );
}
