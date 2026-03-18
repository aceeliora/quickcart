import products from "../data/products";
import ProductCard from "./ProductCard";
import "../styles/ProductList.css";

function ProductList({ addToCart }) {
  return (
    <div className="grid">
      {products.map((product) => (
        <ProductCard 
        key={product.id} 
        product={product} 
        addToCart={addToCart}
        />
      ))}
    </div>
  );
}

export default ProductList;