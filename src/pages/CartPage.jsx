
import { useNavigate } from "react-router-dom";

export default function CartPage({
  cartItems,
  onIncrease,
  onDecrease,
  onRemove
}) {
  const navigate = useNavigate();

  const total = cartItems.reduce(
    (sum, item) =>
      sum + Number(item.price || 0) * item.quantity,
    0
  );

  const totalItems = cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <main className="cart-page">

      <div className="cart-page-header">

        <button
          className="continue-shopping"
          onClick={() => navigate("/")}
        >
          ← Continue Shopping
        </button>

        <h1>My Shopping Basket</h1>

        <p>Your little garden is getting bigger 🌱</p>

      </div>

      {cartItems.length === 0 ? (

        <div className="empty-cart">

          <div className="empty-cart-icon">🪴</div>

          <h2>Your basket is empty</h2>

          <p>
            Let's find something beautiful for your space.
          </p>

          <button onClick={() => navigate("/")}>
            Explore Products
          </button>

        </div>

      ) : (

        <div className="cart-layout">

          <section className="cart-items">

            <h2>Basket Items ({totalItems})</h2>

            {cartItems.map((item) => {
              const id = String(item.id ?? item._id);

              return (
                <article className="cart-item" key={id}>

                  <div className="cart-product-image">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.name}
                      />
                    ) : (
                      <span>🌿</span>
                    )}
                  </div>

                  <div className="cart-item-info">
                    <h3>{item.name}</h3>

                    <p>
                      ₹{Number(item.price || 0).toFixed(2)}
                    </p>
                  </div>

                  <div className="cart-quantity">

                    <button
                      onClick={() => onDecrease(id)}
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() => onIncrease(id)}
                      aria-label="Increase quantity"
                    >
                      +
                    </button>

                  </div>

                  <strong className="cart-item-total">
                    ₹{(
                      Number(item.price || 0) * item.quantity
                    ).toFixed(2)}
                  </strong>

                  <button
                    className="remove-cart-item"
                    onClick={() => onRemove(id)}
                  >
                    Remove
                  </button>

                </article>
              );
            })}

          </section>

          <aside className="cart-summary">

            <h2>Order Summary</h2>

            <div>
              <span>Total Items</span>
              <span>{totalItems}</span>
            </div>

            <div>
              <span>Subtotal</span>
              <span>₹{total.toFixed(2)}</span>
            </div>

            <div>
              <span>Delivery</span>
              <span>Calculated at checkout</span>
            </div>

            <hr />

            <div className="cart-grand-total">
              <strong>Total</strong>
              <strong>₹{total.toFixed(2)}</strong>
            </div>

            <button
              className="checkout-button"
              onClick={() => alert("Checkout coming soon!")}
            >
              Proceed to Checkout
            </button>

          </aside>

        </div>
      )}

    </main>
  );
}
