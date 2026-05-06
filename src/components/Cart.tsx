import { useCartStore } from "../Stores/Store";

function CartPage() {
  const cart = useCartStore((state) => state.cart);
  const clearCart = useCartStore((state) => state.clearCart);
  const totalAmount = cart.reduce((acc, cartItem) => acc + cartItem.price, 0);
  return (
    <>
      <h3>Cart</h3>
      <div>
        {cart.length === 0 && <p>No items in the cart</p>}
        {cart.map((cartItem, index) => (
          <p key={index}>
            {cartItem.name} - {cartItem.price}
          </p>
        ))}
      </div>
      <p>Total Quantity: {cart.length} </p>
      <p>Total Amount: {totalAmount.toFixed(2)} </p>
      <button type="button" onClick={clearCart}>
        Clear Cut
      </button>
    </>
  );
}

export default CartPage;
