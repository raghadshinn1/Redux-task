import { useState } from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../data/cartSlice";

const products = [
  { id: 1, name: "Laptop", price: 500 },
  { id: 2, name: "Mouse", price: 20 },
  { id: 3, name: "Keyboard", price: 50 },
];

function Menu() {
  const dispatch = useDispatch();

  // Local state
  const [search, setSearch] = useState("");

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="menu-section">
      <div className="section-heading">
        <h2>المنتجات</h2>
        <input
          className="search-input"
          type="text"
          placeholder="ابحث عن منتج..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="product-grid">
        {filteredProducts.map((product) => (
          <article className="product-card" key={product.id}>
            <h3>{product.name}</h3>
            <p className="product-price">${product.price}</p>
            <button
              className="add-button"
              onClick={() => dispatch(addToCart(product))}
            >
              إضافة للسلة
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Menu;