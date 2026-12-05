import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../../context/CartContext';

export default function Header() {
  const { totalItems } = useCart();

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand">
          <span className="brand-icon" aria-hidden="true">🛍️</span>
          <div>
            <span className="brand-name">Recôncavo Store</span>
            <span className="brand-tagline">E-commerce em React</span>
          </div>
        </Link>

        <nav className="main-nav" aria-label="Navegação principal">
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            Produtos
          </NavLink>
          <NavLink to="/carrinho" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            Carrinho
            {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
          </NavLink>
          <NavLink to="/checkout" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            Checkout
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
