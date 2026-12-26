
import ProductCard from "../Components/ProductCard";
import useProducts from "../hooks/useProducts";

const API_URL = import.meta.env.VITE_API_URL;

const getProductId = (product) =>
  String(product.id ?? product._id);

export default function Home({
  cartItems = [],
  onAddToCart
}) {
  const {
    products: fetchedProducts,
    loading,
    error
  } = useProducts();

  const products = Array.isArray(fetchedProducts)
    ? fetchedProducts
    : [];

  function getQuantity(product) {
    const id = getProductId(product);

    const item = cartItems.find(
      (cartItem) => String(cartItem.id) === id
    );

    return item ? item.quantity : 0;
  }

  return (
    <div className="planto-home">

      {/* HERO SECTION */}
      <section className="pl-hero">
        <div className="pl-hero-content">

          <p className="pl-subtitle">
            BRING NATURE CLOSER
          </p>

          <h1>
            Make Every
            <br />
            Space <span>Bloom.</span>
          </h1>

          <p className="pl-hero-description">
            Discover beautiful plants and thoughtful
            gardening essentials to transform your
            everyday spaces into something special.
          </p>

          <button
            type="button"
            className="pl-hero-button"
            onClick={() =>
              document
                .getElementById("products")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Explore Collection <span>›</span>
          </button>

        </div>

        <div className="pl-hero-visual">
          <img
            src="https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=1000"
            alt="Beautiful green indoor plants"
          />
        </div>
      </section>

      {/* PRODUCTS SECTION */}
      <section id="products" className="pl-products">

        <div className="pl-section-heading">
          <p>GROW SOMETHING BEAUTIFUL</p>

          <h2>Find Your Green</h2>

          <span>
            A little greenery makes a big difference.
          </span>
        </div>

        {loading && (
          <p className="pl-message">
            Growing your collection...
          </p>
        )}

        {!loading && error && (
          <p className="pl-error">
            {error}
          </p>
        )}

        {!loading && !error && products.length === 0 && (
          <p className="pl-message">
            No products available right now.
          </p>
        )}

        {!loading && !error && products.length > 0 && (
          <div className="pl-product-grid">

            {products.map((product) => {
              const id = getProductId(product);

              return (
                <ProductCard
                  key={id}
                  product={product}
                  quantity={getQuantity(product)}
                  onAdd={() => onAddToCart(product)}
                  apiUrl={API_URL}
                />
              );
            })}

          </div>
        )}

      </section>

      {/* FOOTER */}
      <footer className="pl-footer">

        <div className="pl-footer-brand">
          <h2>🌱 PLANTO</h2>
          <p>Make Every Space Bloom.</p>
        </div>

        <div className="pl-footer-bottom">
          <span>
            © 2026 PLANTO. Grow with nature.
          </span>
        </div>

      </footer>

    </div>
  );
}
