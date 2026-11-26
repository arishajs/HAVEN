import { useStore } from "../context/StoreContext";
import "./ProductCard.css";

function ProductCard({ product }) {
  const {
    addToCart,
    toggleWishlist,
    isWishlisted
  } = useStore();

  return (
    <div className="product-card">

      <div className="product-image">
        <img src={product.thumbnail} alt={product.title} />

        <span className="product-badge">
          {product.discountPercentage
            ? `${Math.round(product.discountPercentage)}% OFF`
            : "NEW"}
        </span>

        <button
          className={`wishlist-btn ${isWishlisted(product.id) ? "active" : ""}`}
          onClick={() => toggleWishlist(product)}
          aria-label="Toggle wishlist"
        >
          <i className={`bi ${isWishlisted(product.id) ? "bi-heart-fill" : "bi-heart"}`}></i>
        </button>

        <button
          className="quick-add"
          onClick={() => addToCart(product)}
        >
          <i className="bi bi-bag-plus"></i> ADD TO BAG
        </button>
      </div>

      <div className="product-info">
        <span className="product-category">
          {product.category}
        </span>

        <h5>{product.title}</h5>

        <div className="product-bottom">
          <strong>${product.price.toFixed(2)}</strong>

          <span className="product-rating">
            <i className="bi bi-star-fill"></i>
            {product.rating}
          </span>
        </div>
      </div>

    </div>
  );
}

export default ProductCard;