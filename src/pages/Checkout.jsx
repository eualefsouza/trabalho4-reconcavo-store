import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import OrderSummary from '../components/OrderSummary/OrderSummary';

export default function Checkout() {
  const { cartItems, subtotal, totalItems, clearCart } = useCart();

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    address: '',
    city: '',
    payment: 'pix',
  });
  const [orderCompleted, setOrderCompleted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    clearCart();
    setOrderCompleted(true);
  };

  if (orderCompleted) {
    return (
      <section className="page-section">
        <div className="success-box">
          <h1>Pedido Confirmado! 🎉</h1>
          <p>
            Obrigado pela compra, <strong>{formData.fullName}</strong>! Enviamos o resumo do
            pedido simulado para <strong>{formData.email}</strong>.
          </p>
          <Link to="/" className="btn btn-primary">
            Voltar para a Loja
          </Link>
        </div>
      </section>
    );
  }

  if (cartItems.length === 0) {
    return (
      <section className="page-section">
        <div className="empty-state">
          <h1>Checkout</h1>
          <p>Adicione pelo menos um produto ao carrinho antes de finalizar o pedido.</p>
          <Link to="/" className="btn btn-primary">
            Ir para o Catálogo
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="page-section">
      <div className="page-header">
        <h1>Finalizar Pedido (Checkout Simulado)</h1>
        <p className="muted-text">Preencha os dados abaixo para concluir sua compra.</p>
      </div>

      <div className="cart-layout">
        <form className="checkout-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="fullName">Nome Completo *</label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              className="form-control"
              required
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Seu nome completo"
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">E-mail *</label>
            <input
              id="email"
              name="email"
              type="email"
              className="form-control"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="seuemail@exemplo.com"
            />
          </div>

          <div className="form-group">
            <label htmlFor="address">Endereço de Entrega *</label>
            <input
              id="address"
              name="address"
              type="text"
              className="form-control"
              required
              value={formData.address}
              onChange={handleChange}
              placeholder="Rua, número e bairro"
            />
          </div>

          <div className="form-group">
            <label htmlFor="city">Cidade / Estado *</label>
            <input
              id="city"
              name="city"
              type="text"
              className="form-control"
              required
              value={formData.city}
              onChange={handleChange}
              placeholder="Ex.: Salvador - BA"
            />
          </div>

          <div className="form-group">
            <label htmlFor="payment">Forma de Pagamento</label>
            <select
              id="payment"
              name="payment"
              className="form-control"
              value={formData.payment}
              onChange={handleChange}
            >
              <option value="pix">PIX (Aprovação imediata)</option>
              <option value="cartao">Cartão de Crédito</option>
              <option value="boleto">Boleto Bancário</option>
            </select>
          </div>

          <button type="submit" className="btn btn-primary btn-block">
            Confirmar Pedido
          </button>
        </form>

        <OrderSummary subtotal={subtotal} totalItems={totalItems} showCheckoutButton={false} />
      </div>
    </section>
  );
}
