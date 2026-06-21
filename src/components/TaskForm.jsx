/**
 * Formulario partilhado: titulo (obrigatorio) e descricao.
 * Usado em criar e editar tarefa; validacao e mensagens no componente pai.
 */
export default function TaskForm({
  titulo,
  descricao,
  onTituloChange,
  onDescricaoChange,
  tituloError,
  onSubmit,
  children = null,
  descricaoRows = 4,
}) {
  return (
    <form onSubmit={onSubmit} className="form" noValidate>
      <label className={tituloError ? "label-has-error" : undefined}>
        Titulo
        <input
          value={titulo}
          onChange={(e) => onTituloChange(e.target.value)}
          required
          aria-invalid={Boolean(tituloError)}
          aria-describedby={tituloError ? "titulo-erro" : undefined}
        />
      </label>
      {tituloError ? (
        <p id="titulo-erro" className="field-error" role="alert">
          {tituloError}
        </p>
      ) : null}

      <label>
        Descricao
        <textarea
          value={descricao}
          onChange={(e) => onDescricaoChange(e.target.value)}
          rows={descricaoRows}
        />
      </label>

      {children}
    </form>
  );
}
