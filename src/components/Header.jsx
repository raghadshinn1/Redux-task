import { useSelector } from "react-redux";
import { selectCartCount } from "../data/selectors";

function Header() {
  const cartCount = useSelector(selectCartCount);

  return (
    <header className="store-header">
      <h1>Amman Store</h1>
      <div className="cart-count">السلة ({cartCount})</div>
    </header>
  );
}

export default Header;