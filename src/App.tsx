import useCounterStore from "./Stores/Store";

function App() {
  const counter = useCounterStore();
  const decrement = () => {
    if (counter.count === 0) {
      counter.zeroTrap();
    } else {
      counter.decrement();
    }
  };

  return (
    <div>
      <h1>Counter</h1>
      <h3>Count : {counter.count}</h3>
      <button type="button" onClick={counter.increment}>
        +
      </button>
      <br />
      <button type="button" onClick={decrement}>
        -
      </button>
    </div>
  );
}

export default App;
