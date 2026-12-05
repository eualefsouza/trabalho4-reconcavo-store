import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import CartItem from '../components/CartItem/CartItem';
import OrderSummary from '../components/OrderSummary/OrderSummary';

export default function Cart() {
  const { cartItems, updateQuantity, removeFromCart, clearCart, subtotal, totalItems } =
    useCart();

  return (
    <section className="page-section">
      <div className="page-header-row">
        <div>
          <h1>Seu Carrinho</h1>
          <p className="muted-text">Revise os itens antes de finalizar o pedido.</p>
        </div>
        {cartItems.length > 0 && (
          <button type="button" className="btn btn-outline" onClick={clearCart}>
            Esvaziar Carrinho
          </button>
        )}
      </div>

      {cartItems.length === 0 ? (
        <div className="empty-state">
          <p>Seu carrinho está vazio no momento.</p>
          <Link to="/" className="btn btn-primary">
            Explorar Produtos
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-list">
            {cartItems.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                onUpdateQuantity={updateQuantity}
                onRemove={removeFromCart}
              />
            ))}
          </div>

          <OrderSummary subtotal={subtotal} totalItems={totalItems} />
        </div>
      )}
    </section>
  );
}
