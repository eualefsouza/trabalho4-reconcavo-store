import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { fetchProductById } from '../services/api';
import { useCart } from '../context/CartContext';
import { formatCurrency, translateCategory } from '../utils/helpers';
import LoadingSpinner from '../components/LoadingSpinner/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage/ErrorMessage';

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadProduct = async () => {
      setLoading(true);
      setError('');
      try {
        const data = await fetchProductById(id);
        setProduct(data);
      } catch (err) {
        setError(err.message || 'Erro ao carregar detalhes do produto.');
      } finally {
        setLoading(false);
      }
    };
    loadProduct();
  }, [id]);

  if (loading) return <LoadingSpinner message="Carregando detalhes do produto..." />;
  if (error) {
    return (
      <section className="page-section">
        <ErrorMessage message={error} />
        <Link to="/" className="btn btn-outline">
          ← Voltar para a loja
        </Link>
      </section>
    );
  }

  return (
    <section className="page-section">
      <Link to="/" className="back-link">
        ← Voltar para o catálogo
      </Link>

      <div className="detail-grid">
        <div className="detail-image-box">
          <img src={product.image} alt={product.title} />
        </div>

        <div className="detail-info">
          <span className="product-category">{translateCategory(product.category)}</span>
          <h1>{product.title}</h1>
          <p className="detail-rating">
            ⭐ {product.rating?.rate ?? '4.5'} ({product.rating?.count ?? 0} avaliações)
          </p>
          <p className="detail-price">{formatCurrency(product.price)}</p>
          <p className="detail-desc">{product.description}</p>

          <div className="detail-actions">
            <div className="qty-control">
              <button
                type="button"
                className="qty-btn"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              >
                −
              </button>
              <span className="qty-value">{quantity}</span>
              <button
                type="button"
                className="qty-btn"
                onClick={() => setQuantity((q) => q + 1)}
              >
                +
              </button>
            </div>

            <button
              type="button"
              className="btn btn-primary"
              onClick={() => addToCart(product, quantity)}
            >
              Adicionar ao Carrinho
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
