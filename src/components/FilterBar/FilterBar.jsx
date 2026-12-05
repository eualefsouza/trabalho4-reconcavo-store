import { translateCategory } from '../../utils/helpers';

export default function FilterBar({
  categories,
  selectedCategory,
  onCategoryChange,
  searchTerm,
  onSearchChange,
  maxPrice,
  onMaxPriceChange,
  onResetFilters,
}) {
  return (
    <section className="filter-bar" aria-label="Filtros de produtos">
      <div className="filter-group">
        <label htmlFor="search-input">Buscar produto</label>
        <input
          id="search-input"
          type="text"
          className="form-control"
          placeholder="Ex.: mochila, jaqueta, monitor..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      <div className="filter-group">
        <label htmlFor="category-select">Categoria</label>
        <select
          id="category-select"
          className="form-control"
          value={selectedCategory}
          onChange={(e) => onCategoryChange(e.target.value)}
        >
          <option value="all">Todas as categorias</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {translateCategory(cat)}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="price-range">
          Preço máximo: <strong>R$ {Math.round(maxPrice * 5.2)}</strong>
        </label>
        <input
          id="price-range"
          type="range"
          min="10"
          max="1000"
          step="10"
          value={maxPrice}
          onChange={(e) => onMaxPriceChange(Number(e.target.value))}
        />
      </div>

      <div className="filter-actions">
        <button type="button" className="btn btn-outline" onClick={onResetFilters}>
          Limpar Filtros
        </button>
      </div>
    </section>
  );
}
