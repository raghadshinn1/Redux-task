import { useSelector, useDispatch } from "react-redux";
import { removeFromCart } from "../data/cartSlice";
import {
  selectCartCount,
  selectCartTotal,
} from "../data/selectors";

function Cart() {
  // PLANNED MISTAKE: This creates a new array and triggers the selector stability warning.
  const items = useSelector((state) =>
    state.cart.items.filter((item) => item.quantity > 0)
  );
  // const items = useSelector((state) => state.cart.items);

  const count = useSelector(selectCartCount);

  const total = useSelector(selectCartTotal);

  const dispatch = useDispatch();

  return (
    <aside className="cart-panel">
      <div className="cart-heading">
        <h2>السلة</h2>
        <span>{count} عناصر</span>
      </div>

      <div className="cart-items">
        {items.map((item) => (
          <div className="cart-item" key={item.id}>
            <div>
              <h3>{item.name}</h3>
              <p>{item.price.toFixed(2)} JD × {item.quantity}</p>
            </div>
            <button
              className="remove-button"
              onClick={() => dispatch(removeFromCart(item.id))}
              aria-label={`إزالة ${item.name}`}
            >
              إزالة
            </button>
          </div>
        ))}
      </div>

      <div className="cart-total">
        <span>الإجمالي</span>
        <strong>{total.toFixed(2)} JD</strong>
      </div>
    </aside>
  );
}

export default Cart;