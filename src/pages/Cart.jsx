import { useCart } from "../context/CartContext";

function Cart() {
  const { state, dispatch } = useCart();

  const total = state.cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (state.cart.length === 0) {
    return (
      <div className="empty-cart">
        <h1>Your Cart is Empty 🛒</h1>
        <p>Add some products to your cart.</p>
      </div>
    );
  }

  return (
    <div className="page">

      <h1>Shopping Cart</h1>

      <div className="cart-list">

        {state.cart.map((item) => (

          <div className="cart-item" key={item.id}>

            <img
              src={item.image}
              alt={item.title}
            />

            <div>
              <h3>{item.title}</h3>

              <p>
                ${item.price}
              </p>

              <div className="quantity">

                <button
                  onClick={() =>
                    dispatch({
                      type: "DECREASE",
                      id: item.id,
                    })
                  }
                >
                  -
                </button>

                <span>{item.quantity}</span>

                <button
                  onClick={() =>
                    dispatch({
                      type: "INCREASE",
                      id: item.id,
                    })
                  }
                >
                  +
                </button>

              </div>

              <button
                className="remove"
                onClick={() =>
                  dispatch({
                    type: "REMOVE",
                    id: item.id,
                  })
                }
              >
                Remove
              </button>

            </div>

          </div>

        ))}

      </div>

      <div className="cart-total">

        <h2>
          Total: ${total.toFixed(2)}
        </h2>

        <button
          onClick={() =>
            dispatch({ type: "CLEAR" })
          }
        >
          Clear Cart
        </button>

      </div>

    </div>
  );
}

export default Cart;