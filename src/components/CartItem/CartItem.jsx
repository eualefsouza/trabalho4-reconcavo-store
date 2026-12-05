import { Link } from 'react-router-dom';
import { formatCurrency } from '../../utils/helpers';

export default function CartItem({ item, onUpdateQuantity, onRemove }) {
  return (
    <article className="cart-item">
      <img src={item.image} alt={item.title} className="cart-item-img" />

      <div className="cart-item-info">
        <h3>
          <Link to={`/produto/${item.id}`}>{item.title}</Link>
        </h3>
        <p className="muted-text">Unitário: {formatCurrency(item.price)}</p>
      </div>

      <div className="cart-item-controls">
        <div className="qty-control">
          <button
            type="button"
            className="qty-btn"
            aria-label="Diminuir quantidade"
            onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
          >
            −
          </button>
          <span className="qty-value">{item.quantity}</span>
          <button
            type="button"
            className="qty-btn"
            aria-label="Aumentar quantidade"
            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
          >
            +
          </button>
        </div>

        <strong className="cart-item-subtotal">
          {formatCurrency(item.price * item.quantity)}
        </strong>

        <button
          type="button"
          className="btn-remove"
          onClick={() => onRemove(item.id)}
          title="Remover item"
        >
          Remover
        </button>
      </div>
    </article>
  );
}
