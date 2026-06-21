/**
 * Persistencia da entidade Tarefa (CRUD) em localStorage.
 * Cada utilizador tem a sua propria chave (dudexi_tasks_<userId>).
 */
import { getSession } from "./authStore";

const LEGACY_KEY = "dudexi_tasks";

function tasksKey() {
  const session = getSession();
  if (!session) return null;
  return `dudexi_tasks_${session.userId}`;
}

function readTasks() {
  const key = tasksKey();
  if (!key) return [];

  const raw = localStorage.getItem(key);
  if (!raw) {
    migrateLegacyTasks(key);
    return readTasksFromKey(key);
  }
  return readTasksFromKey(key);
}

function readTasksFromKey(key) {
  const raw = localStorage.getItem(key);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.map(normalizeTask);
  } catch {
    return [];
  }
}

/** Tarefas antigas (chave global) passam para o utilizador atual na primeira leitura. */
function migrateLegacyTasks(userKey) {
  const legacyRaw = localStorage.getItem(LEGACY_KEY);
  if (!legacyRaw) return;
  try {
    const parsed = JSON.parse(legacyRaw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      localStorage.setItem(userKey, legacyRaw);
    }
    localStorage.removeItem(LEGACY_KEY);
  } catch {
    localStorage.removeItem(LEGACY_KEY);
  }
}

function normalizeTask(task) {
  if (Array.isArray(task.historico)) return task;
  const fallback =
    task.criadoEm != null
      ? [
          {
            id: crypto.randomUUID(),
            criadoEm: task.criadoEm,
            texto: "Registo anterior (sem eventos gravados).",
          },
        ]
      : [];
  return { ...task, historico: fallback };
}

function writeTasks(tasks) {
  const key = tasksKey();
  if (!key) return;
  localStorage.setItem(key, JSON.stringify(tasks));
}

function pushHistoricoEntries(current, entries) {
  const base = [...(current.historico ?? [])];
  return [...base, ...entries];
}

export function listTasks() {
  return readTasks();
}

export function createTask(input) {
  const tasks = readTasks();
  const now = new Date().toISOString();
  const task = {
    id: crypto.randomUUID(),
    titulo: input.titulo.trim(),
    descricao: (input.descricao ?? "").trim(),
    concluida: false,
    criadoEm: now,
    historico: [
      {
        id: crypto.randomUUID(),
        criadoEm: now,
        texto: "Tarefa criada.",
      },
    ],
  };
  const next = [task, ...tasks];
  writeTasks(next);
  return task;
}

export function getTaskById(id) {
  return readTasks().find((t) => t.id === id);
}

export function updateTask(id, partialData) {
  const current = getTaskById(id);
  if (!current) return null;

  const rest = { ...partialData };
  delete rest.historico;
  const now = new Date().toISOString();
  const extra = [];

  if (rest.titulo !== undefined && rest.titulo !== current.titulo) {
    extra.push({
      id: crypto.randomUUID(),
      criadoEm: now,
      texto: "Título atualizado.",
    });
  }
  if (
    rest.descricao !== undefined &&
    rest.descricao !== current.descricao
  ) {
    extra.push({
      id: crypto.randomUUID(),
      criadoEm: now,
      texto: "Descrição atualizada.",
    });
  }
  if (
    rest.concluida !== undefined &&
    rest.concluida !== current.concluida
  ) {
    extra.push({
      id: crypto.randomUUID(),
      criadoEm: now,
      texto: rest.concluida
        ? "Tarefa marcada como concluída."
        : "Tarefa reaberta (pendente).",
    });
  }

  const merged = {
    ...current,
    ...rest,
    historico: pushHistoricoEntries(current, extra),
  };

  const nextTasks = readTasks().map((task) =>
    task.id === id ? merged : task
  );
  writeTasks(nextTasks);
  return merged;
}

export function deleteTask(id) {
  const nextTasks = readTasks().filter((task) => task.id !== id);
  writeTasks(nextTasks);
}

/** Todos os eventos de histórico, mais recentes primeiro. */
export function listAllHistoricoEntries() {
  const tasks = readTasks();
  const out = [];
  for (const task of tasks) {
    for (const h of task.historico ?? []) {
      out.push({
        id: h.id,
        criadoEm: h.criadoEm,
        texto: h.texto,
        taskId: task.id,
        taskTitulo: task.titulo,
      });
    }
  }
  out.sort((a, b) => new Date(b.criadoEm) - new Date(a.criadoEm));
  return out;
}
