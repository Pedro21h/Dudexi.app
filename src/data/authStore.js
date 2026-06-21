/**
 * Autenticacao local (demo / PWA offline).
 * Utilizadores e sessao guardados em localStorage — nao usar em producao real.
 */
const USERS_KEY = "dudexi_users";
const SESSION_KEY = "dudexi_session";

const DEMO_USER = {
  id: "demo-user",
  nome: "Utilizador demo",
  email: "demo@dudexi.com",
  password: "123456",
};

function readUsers() {
  const raw = localStorage.getItem(USERS_KEY);
  if (!raw) {
    writeUsers([DEMO_USER]);
    return [DEMO_USER];
  }
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [DEMO_USER];
  } catch {
    return [DEMO_USER];
  }
}

function writeUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function getSession() {
  const raw = localStorage.getItem(SESSION_KEY);
  if (!raw) return null;
  try {
    const session = JSON.parse(raw);
    if (!session?.userId) return null;
    const user = readUsers().find((u) => u.id === session.userId);
    if (!user) {
      localStorage.removeItem(SESSION_KEY);
      return null;
    }
    return {
      userId: user.id,
      nome: user.nome,
      email: user.email,
    };
  } catch {
    return null;
  }
}

export function registerUser({ nome, email, password }) {
  const users = readUsers();
  const normalizedEmail = email.trim().toLowerCase();
  if (users.some((u) => u.email === normalizedEmail)) {
    return { ok: false, error: "Este email ja esta registado." };
  }
  const user = {
    id: crypto.randomUUID(),
    nome: nome.trim(),
    email: normalizedEmail,
    password,
  };
  writeUsers([...users, user]);
  return { ok: true, user };
}

export function login(email, password) {
  const normalizedEmail = email.trim().toLowerCase();
  const user = readUsers().find(
    (u) => u.email === normalizedEmail && u.password === password
  );
  if (!user) {
    return { ok: false, error: "Email ou senha incorretos." };
  }
  const session = { userId: user.id, nome: user.nome, email: user.email };
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  return { ok: true, session };
}

export function logout() {
  localStorage.removeItem(SESSION_KEY);
}
