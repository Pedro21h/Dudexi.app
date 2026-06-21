import { useState } from "react";
import { useNavigate } from "react-router-dom";
import TaskForm from "../components/TaskForm";
import { createTask } from "../data/tasksStore";

export default function NewTaskPage() {
  const navigate = useNavigate();
  const [titulo, setTitulo] = useState("");
  const [descricao, setDescricao] = useState("");
  const [tituloError, setTituloError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const trimmed = titulo.trim();
    if (!trimmed) {
      setTituloError("O titulo e obrigatorio.");
      return;
    }
    setTituloError("");
    const task = createTask({ titulo, descricao });
    navigate(`/tarefas/${task.id}`);
  }

  return (
    <section>
      <h2>Nova tarefa</h2>
      <TaskForm
        titulo={titulo}
        descricao={descricao}
        onTituloChange={(v) => {
          setTitulo(v);
          if (tituloError) setTituloError("");
        }}
        onDescricaoChange={setDescricao}
        tituloError={tituloError}
        onSubmit={handleSubmit}
        descricaoRows={4}
      >
        <button type="submit">Criar tarefa</button>
      </TaskForm>
    </section>
  );
}
