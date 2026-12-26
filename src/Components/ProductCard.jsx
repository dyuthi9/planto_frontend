
export default function ProductCard({
  product,
  quantity = 0,
  onAdd,
  apiUrl
}) {
  const name = product.name || "Plant";

  const description =
    product.description || product.note || "";

  const price = Number(product.price || 0);

  const imagePath =
    product.image_path || product.image || "";

  const imageUrl = imagePath
    ? imagePath.startsWith("http")
      ? imagePath
      : imagePath.startsWith("/")
        ? `${apiUrl || ""}${imagePath}`
        : `${apiUrl || ""}/${imagePath}`
    : "";

  return (
    <article className="pl-card">

      <div className="pl-arch">

        {imageUrl ? (
          <img
            className="pl-image"
            src={imageUrl}
            alt={name}
            loading="lazy"
          />
        ) : (
          <div className="pl-image-placeholder">
            🌱
          </div>
        )}

      </div>

      <div className="pl-card-details">

        <h3 className="pl-name">
          {name}
        </h3>

        {description && (
          <p className="pl-note">
            {description}
          </p>
        )}

        <strong className="pl-price">
          ₹{price.toLocaleString("en-IN")}
        </strong>

        <button
          type="button"
          className="pl-add"
          onClick={onAdd}
        >
          {quantity > 0
            ? `Added · ${quantity}`
            : "Add to Basket"}
        </button>

      </div>

    </article>
  );
}
