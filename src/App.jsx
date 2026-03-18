import { useState } from "react";
import Header from "./components/Header";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";

function App() {
  const [cart, setCart] = useState([]);
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addToCart = (product) => {
  const existingItem = cart.find((item) => item.id === product.id);

  if (existingItem) {
    const updatedCart = cart.map((item) =>
      item.id === product.id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );
    setCart(updatedCart);
  } else {
    setCart([...cart, { ...product, quantity: 1 }]);
  }
};

  return (
    <div>
      <Header
  cartCount={totalItems}
  setIsCartOpen={setIsCartOpen}
/>
      <ProductList addToCart={addToCart} />
      <Cart
  cart={cart}
  setCart={setCart}
  isOpen={isCartOpen}
  setIsOpen={setIsCartOpen}
/>
    </div>
  );
}

export default App;