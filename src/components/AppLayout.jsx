import { Link, Outlet } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function AppLayout() {
  const { user, logout } = useAuth();

  return (
    <div className="app">
      <header className="header">
        <div className="header-brand">
          <h1>Dudexi</h1>
          {user ? (
            <span className="header-user">Ola, {user.nome}</span>
          ) : null}
        </div>
        <nav>
          <Link to="/tarefas">Tarefas</Link>
          <Link to="/tarefas/nova">Nova tarefa</Link>
          <Link to="/tarefas/concluidas">Concluidas</Link>
          <Link to="/tarefas/historico">Historico</Link>
          <button type="button" className="nav-logout" onClick={logout}>
            Sair
          </button>
        </nav>
      </header>

      <main>
        <Outlet />
      </main>
    </div>
  );
}
