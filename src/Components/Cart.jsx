
const rupees = (amount) =>
  "₹" + Number(amount).toLocaleString("en-IN");

export default function Cart({ items, onRemove }) {

  const total = items.reduce(
    (sum, item) =>
      sum + Number(item.price) * item.quantity,
    0
  );

  return (
    <section className="pl-cart" aria-label="Your basket">

      {items.length === 0 && (
        <p>Your basket is empty.</p>
      )}

      {items.map((item) => (

        <div key={item.id} className="pl-line">

          <span>
            {item.name} × {item.quantity}
          </span>

          <span className="pl-line-end">

            <strong>
              {rupees(item.price * item.quantity)}
            </strong>

            <button
              type="button"
              className="pl-remove"
              aria-label={`Remove one ${item.name}`}
              onClick={() => onRemove(item.id)}
            >
              −
            </button>

          </span>
        </div>

      ))}

      <div className="pl-total">
        <span>Total</span>
        <span>{rupees(total)}</span>
      </div>

    </section>
  );
}
