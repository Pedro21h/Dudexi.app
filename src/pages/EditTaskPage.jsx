import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import TaskForm from "../components/TaskForm";
import { deleteTask, getTaskById, updateTask } from "../data/tasksStore";

/** Formulario de edicao remonta quando `id` muda (via key no export default). */
function EditTaskForm({ id }) {
  const navigate = useNavigate();
  const [task, setTask] = useState(() => getTaskById(id));
  const [titulo, setTitulo] = useState(() => getTaskById(id)?.titulo ?? "");
  const [descricao, setDescricao] = useState(
    () => getTaskById(id)?.descricao ?? ""
  );
  const [tituloError, setTituloError] = useState("");

  if (!task) {
    return (
      <section>
        <p>Tarefa nao encontrada.</p>
        <Link to="/tarefas">Voltar para lista</Link>
      </section>
    );
  }

  function handleSave(event) {
    event.preventDefault();
    const trimmedTitulo = titulo.trim();
    if (!trimmedTitulo) {
      setTituloError("O titulo e obrigatorio.");
      return;
    }
    setTituloError("");
    updateTask(id, {
      titulo: trimmedTitulo,
      descricao: descricao.trim(),
    });
    navigate(`/tarefas/${id}`);
  }

  function handleToggleConcluida() {
    const current = getTaskById(id);
    if (!current) return;
    const updated = updateTask(id, { concluida: !current.concluida });
    if (updated) setTask(updated);
  }

  function handleDelete() {
    if (!confirm("Excluir esta tarefa?")) return;
    deleteTask(id);
    navigate("/tarefas");
  }

  return (
    <section className="task-detail">
      <div className="row">
        <h2>Editar tarefa</h2>
        <Link to={`/tarefas/${id}`}>Cancelar</Link>
      </div>

      <TaskForm
        titulo={titulo}
        descricao={descricao}
        onTituloChange={(v) => {
          setTitulo(v);
          if (tituloError) setTituloError("");
        }}
        onDescricaoChange={setDescricao}
        tituloError={tituloError}
        onSubmit={handleSave}
        descricaoRows={5}
      >
        <label className="checkbox-row">
          <input
            type="checkbox"
            checked={task.concluida}
            onChange={handleToggleConcluida}
          />
          Concluida
        </label>

        <div className="form-actions">
          <button type="submit">Salvar alteracoes</button>
          <button type="button" className="button-danger" onClick={handleDelete}>
            Excluir
          </button>
        </div>
      </TaskForm>
    </section>
  );
}

export default function EditTaskPage() {
  const { id } = useParams();
  if (!id) {
    return (
      <section>
        <p>Tarefa nao encontrada.</p>
        <Link to="/tarefas">Voltar para lista</Link>
      </section>
    );
  }
  return <EditTaskForm key={id} id={id} />;
}
