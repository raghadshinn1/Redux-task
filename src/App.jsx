import Header from "./components/Header";
import Menu from "./components/Menu";
import Cart from "./components/Cart";

function App() {
  return (
    <div className="store-shell">
      <Header />

      <main className="store-layout">
        <Menu />
        <Cart />
      </main>
    </div>
  );
}

export default App;