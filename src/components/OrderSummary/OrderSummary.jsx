import { Link } from 'react-router-dom';
import { formatCurrency } from '../../utils/helpers';

export default function OrderSummary({ subtotal, totalItems, showCheckoutButton = true }) {
  // Frete grátis acima de US$ 100 (R$ 520)
  const shipping = subtotal === 0 || subtotal >= 100 ? 0 : 12;
  const total = subtotal + shipping;

  return (
    <aside className="order-summary">
      <h2>Resumo do Pedido</h2>
      <ul className="summary-list">
        <li>
          <span>Itens ({totalItems})</span>
          <span>{formatCurrency(subtotal)}</span>
        </li>
        <li>
          <span>Frete</span>
          <span>{shipping === 0 ? 'Grátis' : formatCurrency(shipping)}</span>
        </li>
        <li className="summary-total">
          <strong>Total</strong>
          <strong>{formatCurrency(total)}</strong>
        </li>
      </ul>

      {showCheckoutButton && (
        <Link to="/checkout" className="btn btn-primary btn-block">
          Finalizar Pedido
        </Link>
      )}
    </aside>
  );
}
