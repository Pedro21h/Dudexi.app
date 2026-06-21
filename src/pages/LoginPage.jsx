import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function LoginPage() {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from ?? "/tarefas";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  if (isAuthenticated) {
    return <Navigate to={from} replace />;
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!email.trim()) {
      setError("Informe o email.");
      return;
    }
    if (!password) {
      setError("Informe a senha.");
      return;
    }
    const result = login(email, password);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    navigate(from, { replace: true });
  }

  return (
    <div className="auth-page">
      <section className="auth-card">
        <h1>Dudexi</h1>
        <p className="auth-subtitle">Entre para gerir as suas tarefas</p>

        <form onSubmit={handleSubmit} className="form auth-form" noValidate>
          <label>
            Email
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError("");
              }}
              autoComplete="email"
              placeholder="seu@email.com"
            />
          </label>

          <label>
            Senha
            <input
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (error) setError("");
              }}
              autoComplete="current-password"
              placeholder="********"
            />
          </label>

          {error ? (
            <p className="field-error" role="alert">
              {error}
            </p>
          ) : null}

          <button type="submit" className="auth-submit">
            Entrar
          </button>
        </form>

        <p className="auth-footer">
          Ainda nao tem conta? <Link to="/cadastro">Criar conta</Link>
        </p>

        <p className="auth-hint muted">
          Demo: <strong>demo@dudexi.com</strong> / <strong>123456</strong>
        </p>
      </section>
    </div>
  );
}
