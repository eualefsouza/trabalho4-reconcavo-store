export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>
          <strong>Recôncavo Store</strong> — Projeto Final desenvolvido com React, Vite e React Router.
        </p>
        <p className="muted-text">
          Dados de produtos fornecidos pela{' '}
          <a href="https://fakestoreapi.com/" target="_blank" rel="noopener noreferrer">
            Fake Store API
          </a>
          .
        </p>
      </div>
    </footer>
  );
}
