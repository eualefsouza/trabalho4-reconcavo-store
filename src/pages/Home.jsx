import { useEffect, useState } from 'react';
import { fetchCategories, fetchProducts } from '../services/api';
import FilterBar from '../components/FilterBar/FilterBar';
import ProductCard from '../components/ProductCard/ProductCard';
import LoadingSpinner from '../components/LoadingSpinner/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage/ErrorMessage';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Estados locais dos filtros
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [maxPrice, setMaxPrice] = useState(1000);

  const loadData = async () => {
    setLoading(true);
    setError('');
    try {
      const [productsData, categoriesData] = await Promise.all([
        fetchProducts(),
        fetchCategories(),
      ]);
      setProducts(productsData);
      setCategories(categoriesData);
    } catch (err) {
      setError(err.message || 'Erro ao carregar os dados da loja.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleResetFilters = () => {
    setSelectedCategory('all');
    setSearchTerm('');
    setMaxPrice(1000);
  };

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch = product.title
      .toLowerCase()
      .includes(searchTerm.trim().toLowerCase());
    const matchesPrice = product.price <= maxPrice;
    return matchesCategory && matchesSearch && matchesPrice;
  });

  return (
    <section className="page-section">
      <div className="page-header">
        <h1>Catálogo de Produtos</h1>
        <p className="muted-text">
          Explore nossa seleção e filtre por categoria, preço ou palavra-chave.
        </p>
      </div>

      <FilterBar
        categories={categories}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        maxPrice={maxPrice}
        onMaxPriceChange={setMaxPrice}
        onResetFilters={handleResetFilters}
      />

      {loading && <LoadingSpinner message="Carregando catálogo de produtos..." />}
      {!loading && error && <ErrorMessage message={error} onRetry={loadData} />}

      {!loading && !error && (
        <>
          <p className="results-count">
            Exibindo <strong>{filteredProducts.length}</strong> de {products.length} produtos
          </p>

          {filteredProducts.length === 0 ? (
            <div className="empty-state">
              <p>Nenhum produto encontrado com os filtros aplicados.</p>
              <button type="button" className="btn btn-primary" onClick={handleResetFilters}>
                Mostrar todos os produtos
              </button>
            </div>
          ) : (
            <div className="products-grid">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
}
