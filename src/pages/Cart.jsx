import { Link } from "react-router-dom";
import { useStore } from "../context/StoreContext";

function Cart() {
  const {
    cart,
    cartTotal,
    removeFromCart,
    updateQuantity
  } = useStore();

  return (
    <>
      <section className="page-heading">
        <span className="section-label">YOUR HAVEN BAG</span>
        <h1 className="mt-3">Shopping Cart</h1>
        <p>Everything you love, in one place.</p>
      </section>

      <section className="section-padding">
        <div className="container">

          {cart.length === 0 ? (
            <div className="text-center py-5">
              <i className="bi bi-bag display-1 text-success"></i>
              <h2 className="mt-4">Your bag is waiting.</h2>
              <p className="text-muted">
                Discover beautiful pieces for your home.
              </p>
              <Link to="/shop" className="primary-btn mt-3">
                EXPLORE SHOP
              </Link>
            </div>
          ) : (
            <div className="row g-5">

              <div className="col-lg-8">
                {cart.map(item => (
                  <div
                    className="cart-item d-flex gap-3 align-items-center"
                    key={item.id}
                  >
                    <img src={item.thumbnail} alt={item.title} />

                    <div className="flex-grow-1">
                      <h6>{item.title}</h6>
                      <span className="text-muted small">
                        ${item.price.toFixed(2)}
                      </span>

                      <div className="quantity-control mt-3">
                        <button onClick={() =>
                          updateQuantity(item.id, -1)
                        }>
                          −
                        </button>

                        <span>{item.quantity}</span>

                        <button onClick={() =>
                          updateQuantity(item.id, 1)
                        }>
                          +
                        </button>
                      </div>
                    </div>

                    <div className="text-end">
                      <strong>
                        ${(item.price * item.quantity).toFixed(2)}
                      </strong>

                      <button
                        className="remove-item d-block mt-3"
                        onClick={() => removeFromCart(item.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="col-lg-4">
                <div className="cart-summary">
                  <h3>Order Summary</h3>

                  <div className="summary-row">
                    <span>Subtotal</span>
                    <strong>${cartTotal.toFixed(2)}</strong>
                  </div>

                  <div className="summary-row">
                    <span>Shipping</span>
                    <span>Calculated at checkout</span>
                  </div>

                  <hr />

                  <div className="summary-row total-row">
                    <span>Estimated Total</span>
                    <strong>${cartTotal.toFixed(2)}</strong>
                  </div>

                  <button
                    className="primary-btn w-100 mt-4"
                    onClick={() => alert(
                      "Demo store: checkout functionality is not connected yet."
                    )}
                  >
                    PROCEED TO CHECKOUT
                  </button>

                  <Link
                    to="/shop"
                    className="continue-shopping"
                  >
                    Continue Shopping →
                  </Link>
                </div>
              </div>

            </div>
          )}

        </div>
      </section>
    </>
  );
}

export default Cart;