import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { formatCurrency, translateCategory } from '../../utils/helpers';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <article className="product-card">
      <Link to={`/produto/${product.id}`} className="product-image-link">
        <img src={product.image} alt={product.title} loading="lazy" />
      </Link>

      <div className="product-body">
        <span className="product-category">{translateCategory(product.category)}</span>
        <h3 className="product-title">
          <Link to={`/produto/${product.id}`}>{product.title}</Link>
        </h3>
        <div className="product-rating">
          ⭐ {product.rating?.rate ?? '4.5'} <span>({product.rating?.count ?? 0})</span>
        </div>
      </div>

      <div className="product-footer">
        <strong className="product-price">{formatCurrency(product.price)}</strong>
        <button
          type="button"
          className="btn btn-primary btn-sm"
          onClick={() => addToCart(product, 1)}
        >
          + Carrinho
        </button>
      </div>
    </article>
  );
}
