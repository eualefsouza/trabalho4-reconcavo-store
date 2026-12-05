const BASE_URL = 'https://fakestoreapi.com';

/**
 * Busca todos os produtos da Fake Store API.
 */
export async function fetchProducts() {
  const response = await fetch(`${BASE_URL}/products`);
  if (!response.ok) {
    throw new Error('Não foi possível carregar os produtos. Tente novamente.');
  }
  return response.json();
}

/**
 * Busca um produto específico pelo ID.
 */
export async function fetchProductById(id) {
  const response = await fetch(`${BASE_URL}/products/${id}`);
  if (!response.ok) {
    throw new Error('Produto não encontrado.');
  }
  const text = await response.text();
  if (!text) {
    throw new Error('Produto não encontrado.');
  }
  return JSON.parse(text);
}

/**
 * Busca a lista de categorias disponíveis.
 */
export async function fetchCategories() {
  const response = await fetch(`${BASE_URL}/products/categories`);
  if (!response.ok) {
    throw new Error('Erro ao carregar categorias.');
  }
  return response.json();
}
