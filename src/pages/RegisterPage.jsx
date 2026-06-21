import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function RegisterPage() {
  const { register, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  if (isAuthenticated) {
    return <Navigate to="/tarefas" replace />;
  }

  function handleSubmit(event) {
    event.preventDefault();
    const trimmedNome = nome.trim();
    const trimmedEmail = email.trim();

    if (!trimmedNome) {
      setError("Informe o nome.");
      return;
    }
    if (!trimmedEmail) {
      setError("Informe o email.");
      return;
    }
    if (!trimmedEmail.includes("@")) {
      setError("Email invalido.");
      return;
    }
    if (password.length < 4) {
      setError("A senha deve ter pelo menos 4 caracteres.");
      return;
    }
    if (password !== confirmPassword) {
      setError("As senhas nao coincidem.");
      return;
    }

    const result = register(trimmedNome, trimmedEmail, password);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    navigate("/tarefas", { replace: true });
  }

  return (
    <div className="auth-page">
      <section className="auth-card">
        <h1>Criar conta</h1>
        <p className="auth-subtitle">Registe-se para usar o Dudexi</p>

        <form onSubmit={handleSubmit} className="form auth-form" noValidate>
          <label>
            Nome
            <input
              value={nome}
              onChange={(e) => {
                setNome(e.target.value);
                if (error) setError("");
              }}
              autoComplete="name"
              placeholder="Seu nome"
            />
          </label>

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
              autoComplete="new-password"
            />
          </label>

          <label>
            Confirmar senha
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => {
                setConfirmPassword(e.target.value);
                if (error) setError("");
              }}
              autoComplete="new-password"
            />
          </label>

          {error ? (
            <p className="field-error" role="alert">
              {error}
            </p>
          ) : null}

          <button type="submit" className="auth-submit">
            Cadastrar
          </button>
        </form>

        <p className="auth-footer">
          Ja tem conta? <Link to="/login">Entrar</Link>
        </p>
      </section>
    </div>
  );
}
