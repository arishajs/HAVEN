import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useStore } from "../context/StoreContext";
import ProductCard from "../component/ProductCard";
import "./Shop.css";

function Shop() {
  const { products, loading, error, wishlist } = useStore();

  const [searchParams] = useSearchParams();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("default");

  const showWishlist = searchParams.get("view") === "wishlist";

  const categories = [
    "all",
    ...new Set(products.map(p => p.category))
  ];

  const filteredProducts = useMemo(() => {
    let result = showWishlist ? wishlist : [...products];

    if (search.trim()) {
      result = result.filter(product =>
        product.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (category !== "all") {
      result = result.filter(
        product => product.category === category
      );
    }

    if (sort === "low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sort === "high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sort === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [products, wishlist, search, category, sort, showWishlist]);

  return (
    <>
      <section className="page-heading">
        <span className="section-label">THE HAVEN COLLECTION</span>
        <h1 className="mt-3">
          {showWishlist ? "Your Wishlist" : "Find your favourite."}
        </h1>
        <p>Thoughtful pieces for beautiful spaces.</p>
      </section>

      <section className="section-padding shop-section">
        <div className="container">

          <div className="shop-toolbar row g-3 mb-5">

            <div className="col-lg-5">
              <div className="search-box">
                <i className="bi bi-search"></i>
                <input
                  type="text"
                  placeholder="Search furniture..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                />
              </div>
            </div>

            <div className="col-6 col-lg-3">
              <select
                className="form-select shop-select"
                value={category}
                onChange={e => setCategory(e.target.value)}
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>
                    {cat === "all" ? "All Categories" : cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-6 col-lg-4">
              <select
                className="form-select shop-select"
                value={sort}
                onChange={e => setSort(e.target.value)}
              >
                <option value="default">Sort By: Default</option>
                <option value="low">Price: Low to High</option>
                <option value="high">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>

          </div>

          <div className="d-flex justify-content-between mb-4">
            <span className="text-muted small">
              {filteredProducts.length} PRODUCTS FOUND
            </span>
          </div>

          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-success"></div>
              <p className="mt-3">Loading collection...</p>
            </div>
          ) : error ? (
            <p className="text-danger text-center">{error}</p>
          ) : filteredProducts.length === 0 ? (
            <div className="empty-shop text-center py-5">
              <i className="bi bi-search"></i>
              <h3 className="mt-3">No products found</h3>
              <p>Try changing your search or filters.</p>
              <button
                className="primary-btn"
                onClick={() => {
                  setSearch("");
                  setCategory("all");
                }}
              >
                CLEAR FILTERS
              </button>
            </div>
          ) : (
            <div className="row g-4">
              {filteredProducts.map(product => (
                <div className="col-6 col-lg-3" key={product.id}>
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          )}

        </div>
      </section>
    </>
  );
}

export default Shop;