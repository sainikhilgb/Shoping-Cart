# Shopping Cart

A simple React shopping cart application built with Vite.

## Features

- Browse a list of products
- Add products to the cart
- Update product quantities in the cart
- Remove products from the cart
- Cart state persists in localStorage
- Responsive design

## Getting Started

### Prerequisites

- Node.js (v18 or newer recommended)
- npm

### Installation

```sh
npm install
```

### Running Locally

```sh
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Building for Production

```sh
npm run build
```

### Preview Production Build

```sh
npm run preview
```

## Project Structure

```
src/
  App.jsx
  App.css
  index.css
  main.jsx
  Data/
    products.js
  components/
    ProductList/
      ProductList.jsx
      ProductList.styled.js
      ProductList.stories.js
      ProductList.lazy.js
    Cart/
      Cart.jsx
      Cart.styled.js
      Cart.stories.js
      Cart.lazy.js
```

## Dependencies

- React
- Vite
- PropTypes
