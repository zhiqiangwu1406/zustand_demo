import { data } from "./PseudoData";
import "./App.css";
import { useCartStore } from "./Stores/Store";
import CartPage from "./components/Cart";
function App() {
  const addToCart = useCartStore((state) => state.addToCart);
  return (
    <main>
      <div>
        {data.map((prod, index) => (
          <div key={index}>
            <h2>{prod.name}</h2> <p>{prod.price}</p>
            <button type="button" onClick={() => addToCart(prod)}>
              Add to cart
            </button>
          </div>
        ))}
      </div>
      <CartPage />
    </main>
  );
}

export default App;
