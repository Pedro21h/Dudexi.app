import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import TaskCard from "../components/TaskCard";
import TaskSearchBar from "../components/TaskSearchBar";
import { listTasks, updateTask } from "../data/tasksStore";
import { taskMatchesQuery } from "../utils/taskFilter";

export default function CompletedTasksPage() {
  const [tasks, setTasks] = useState(() => listTasks());
  const [query, setQuery] = useState("");

  const completed = tasks.filter((t) => t.concluida);

  const filtered = useMemo(
    () => completed.filter((t) => taskMatchesQuery(t, query)),
    [completed, query]
  );

  function handleReabrir(task) {
    updateTask(task.id, { concluida: false });
    setTasks(listTasks());
  }

  return (
    <section>
      <div className="row">
        <h2>Tarefas concluidas</h2>
        <Link to="/tarefas">Voltar</Link>
      </div>

      {completed.length === 0 ? (
        <p>Nenhuma tarefa concluida ainda.</p>
      ) : (
        <>
          <TaskSearchBar
            value={query}
            onChange={setQuery}
            id="task-search-done"
          />

          {filtered.length === 0 ? (
            <p className="search-empty">
              Nenhuma tarefa concluida corresponde a &quot;{query.trim()}&quot;.
            </p>
          ) : (
            <ul className="task-cards">
              {filtered.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  statusLabel="Concluida"
                  className="task-done"
                >
                  <button
                    type="button"
                    className="button-secondary"
                    onClick={() => handleReabrir(task)}
                  >
                    Reabrir
                  </button>
                  <Link to={`/tarefas/${task.id}`}>Abrir</Link>
                  <Link to={`/tarefas/${task.id}/editar`}>Editar</Link>
                </TaskCard>
              ))}
            </ul>
          )}
        </>
      )}
    </section>
  );
}
