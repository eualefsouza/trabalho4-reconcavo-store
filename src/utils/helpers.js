/**
 * Formata valores numéricos para moeda brasileira (BRL).
 * Como a Fake Store API retorna preços em dólar, fazemos uma conversão aproximada para exibição.
 */
export function formatCurrency(value) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value * 5.2);
}

/**
 * Traduz as categorias retornadas pela Fake Store API para português.
 */
export function translateCategory(category) {
  const map = {
    "electronics": "Eletrônicos",
    "jewelery": "Joias e Acessórios",
    "men's clothing": "Moda Masculina",
    "women's clothing": "Moda Feminina",
  };
  return map[category] || category;
}
