import { useState } from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../data/cartSlice";
import { menu } from "../data/menu";

function Menu() {
  const dispatch = useDispatch();

  // Local state
  const [search, setSearch] = useState("");

  const filteredProducts = menu.filter((product) =>
    `${product.name} ${product.category}`
      .toLowerCase()
      .includes(search.toLowerCase())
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
            <span className="product-category">{product.category}</span>
            <h3>{product.name}</h3>
            <p className="product-price">{product.price.toFixed(2)} JD</p>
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