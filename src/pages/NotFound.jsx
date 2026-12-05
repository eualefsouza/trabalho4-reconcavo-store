import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="page-section">
      <div className="empty-state">
        <h1>404 — Página não encontrada</h1>
        <p className="muted-text">
          O endereço que você tentou acessar não existe ou foi removido.
        </p>
        <Link to="/" className="btn btn-primary">
          Voltar para a Página Inicial
        </Link>
      </div>
    </section>
  );
}
