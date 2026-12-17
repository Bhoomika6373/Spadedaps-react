
import { Link, useLocation, useNavigate } from 'react-router-dom';
import AuthForm from './AuthForm.jsx';
import { useCart } from '../context/CartContext.jsx';

export default function Modals() {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  // After login: close the popup, then open the home page
  const handleLogin = () => {
    window.location.hash = '';
    navigate('/home');
  };

  const {
    cart,
    total,
    changeQty,
    removeFromCart
  } = useCart();

  return (
    <>
      {/* LOGIN MODAL */}
      <div className="modal" id="signin">
        <div className="modal-box">
          <a href="#" className="close-btn">&times;</a>

          <h2>Welcome Back</h2>

          <p className="auth-subtitle">
            Login to your SpadedapS account.
          </p>

          <AuthForm
            label="Login"
            onSuccess={handleLogin}
            fields={[
              ['name', 'text', 'Full Name'],
              ['phone', 'tel', 'Phone Number'],
              ['password', 'password', 'Password']
            ]}
          />

          <p className="switch-text">
            Don't have an account?
            <a href="#signup"> Sign Up</a>
          </p>
        </div>
      </div>

      {/* SIGN UP MODAL */}
      <div className="modal" id="signup">
        <div className="modal-box">
          <a href="#" className="close-btn">&times;</a>

          <h2>Create Account</h2>

          <p className="auth-subtitle">
            Join SpadedapS and discover something special.
          </p>

          <AuthForm
            label="Sign Up"
            onSuccess={() => { window.location.hash = 'signin'; }}
            fields={[
              ['name', 'text', 'Full Name'],
              ['phone', 'tel', 'Phone Number'],
              ['email', 'email', 'Email Address'],
              ['password', 'password', 'Create Password'],
              ['confirmPassword', 'password', 'Confirm Password']
            ]}
          />

          <p className="switch-text">
            Already have an account?
            <a href="#signin"> Login</a>
          </p>
        </div>
      </div>

      {/* SIGN OUT MODAL */}
      <div className="modal" id="signout">
        <div className="modal-box">
          <a href="#" className="close-btn">&times;</a>

          <h2>You've Been Signed Out</h2>

          <p style={{ color: '#b8afa5', marginBottom: 20 }}>
            Thank you for visiting SpadedapS.
            We hope to see you again soon.
          </p>

          <Link to="/home" className="btn-primary">
            Back to Home
          </Link>
        </div>
      </div>

      {/* CART MODAL - HIDE ON CHECKOUT PAGE */}
      {pathname !== '/checkout' && (
        <div className="modal" id="cart">
          <div className="modal-box cart-modal-box">

            <a href="#" className="close-btn">&times;</a>

            <h2>Your Cart</h2>

            <div className="cart-items-list">
              {cart.length === 0 ? (
                <p className="cart-empty">
                  Your cart is empty.
                </p>
              ) : (
                cart.map((item, index) => (
                  <div
                    className="cart-item"
                    key={
                      item.cartKey ||
                      item.id ||
                      `${item.name}-${index}`
                    }
                  >
                    {item.image && (
                      <img
                        src={item.image}
                        alt={item.name}
                        className="cart-item-image"
                      />
                    )}

                    <div className="cart-item-info">
                      <p className="cart-item-name">
                        {item.name}
                      </p>

                      {item.size && (
                        <p className="cart-item-price">
                          Size: {item.size}
                        </p>
                      )}

                      {item.color && (
                        <p className="cart-item-price">
                          Colour: {item.color}
                        </p>
                      )}

                      <p className="cart-item-price">
                        ₹{item.price} × {item.qty}
                      </p>
                    </div>

                    <div className="cart-item-actions">
                      <button
                        type="button"
                        onClick={() => changeQty(item, -1)}
                        aria-label="Decrease quantity"
                      >
                        −
                      </button>

                      <span>{item.qty}</span>

                      <button
                        type="button"
                        onClick={() => changeQty(item, 1)}
                        aria-label="Increase quantity"
                      >
                        +
                      </button>

                      <button
                        type="button"
                        className="cart-remove"
                        onClick={() => removeFromCart(item)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* CART TOTAL */}
            <div className="cart-total-row">
              <span>Total</span>
              <span>₹{total}</span>
            </div>

            {/* CHECKOUT BUTTON */}
            {cart.length > 0 ? (
              <Link
                to={{
                  pathname: '/checkout',
                  search: '',
                  hash: ''
                }}
                replace
                className="btn-primary cart-checkout-btn"
              >
                CHECKOUT
              </Link>
            ) : (
              <button
                type="button"
                className="btn-primary cart-checkout-btn"
                disabled
              >
                YOUR CART IS EMPTY
              </button>
            )}

          </div>
        </div>
      )}

    </>
  );
}
