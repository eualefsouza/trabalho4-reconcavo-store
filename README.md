# Trabalho 4: Recôncavo Store (E-commerce em React)

Aplicação web de e-commerce simplificado desenvolvida em **React** com **Vite**, integrando roteamento com React Router, gerenciamento de estado global com Context API, persistência no LocalStorage e consumo da API pública Fake Store API.

## Tecnologias Utilizadas

- **React 18** (Hooks: `useState`, `useEffect`, `useContext`)
- **Vite** (bundler e servidor de desenvolvimento)
- **React Router DOM v6** (navegação SPA, rotas dinâmicas e página 404)
- **Context API + LocalStorage** (estado global e persistência do carrinho)
- **Fake Store API** (`https://fakestoreapi.com/`)
- **CSS3** (layout responsivo mobile-first com Flexbox e Grid)

## Estrutura do Projeto

```text
trabalho4/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── App.css
    ├── components/
    │   ├── Header/Header.jsx
    │   ├── Footer/Footer.jsx
    │   ├── ProductCard/ProductCard.jsx
    │   ├── FilterBar/FilterBar.jsx
    │   ├── CartItem/CartItem.jsx
    │   ├── OrderSummary/OrderSummary.jsx
    │   ├── LoadingSpinner/LoadingSpinner.jsx
    │   ├── ErrorMessage/ErrorMessage.jsx
    │   └── Toast/Toast.jsx
    ├── pages/
    │   ├── Home.jsx
    │   ├── ProductDetail.jsx
    │   ├── Cart.jsx
    │   ├── Checkout.jsx
    │   └── NotFound.jsx
    ├── services/
    │   └── api.js
    ├── context/
    │   └── CartContext.jsx
    └── utils/
        └── helpers.js
```

## Funcionalidades Implementadas

- **Listagem de Produtos (`/`):** Consumo assíncrono da Fake Store API com estados de carregamento e tratamento de erros.
- **Filtros e Busca:** Filtragem em tempo real por categoria, faixa de preço máximo e busca por palavra-chave.
- **Detalhes do Produto (`/produto/:id`):** Página dedicada com imagem, avaliação, descrição completa e seletor de quantidade.
- **Carrinho de Compras (`/carrinho`):** Adição, remoção, alteração de quantidade, cálculo automático de subtotal/frete e persistência no `LocalStorage`.
- **Checkout Simulado (`/checkout`):** Formulário validado com confirmação de pedido e limpeza automática do carrinho.
- **Página 404 (`*`):** Tratamento amigável para rotas inexistentes.

## Como Instalar e Executar

1. Extraia o projeto e abra a pasta `trabalho4` no terminal (ou no VS Code).
2. Instale as dependências:
   ```bash
   npm install
   ```
3. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```
4. Acesse o endereço exibido no terminal (geralmente `http://localhost:5173`).

## Build para Produção / Deploy

Para gerar os arquivos otimizados para deploy na Vercel, Netlify ou GitHub Pages:

```bash
npm run build
```
