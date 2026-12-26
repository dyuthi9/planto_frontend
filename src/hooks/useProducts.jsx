
import { useState, useEffect } from "react";

export default function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchProducts() {
      try {
        const API_URL = import.meta.env.VITE_API_URL;

        if (!API_URL) {
          throw new Error("VITE_API_URL is missing in .env");
        }

        const response = await fetch(
          `${API_URL}/products`
        );

        if (!response.ok) {
          throw new Error(
            `Unable to load products (${response.status})`
          );
        }

        const data = await response.json();

        const productList = Array.isArray(data)
          ? data
          : data.products;

        if (!Array.isArray(productList)) {
          throw new Error("Invalid product response.");
        }

        setProducts(productList);

      } catch (err) {
        console.error(err);
        setError(err.message);

      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  return { products, loading, error };
}
