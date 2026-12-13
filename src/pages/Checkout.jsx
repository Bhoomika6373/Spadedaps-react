
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';

export default function Checkout() {
  const { cart = [], total = 0, removeFromCart } = useCart();

  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [order, setOrder] = useState(null);
  const [error, setError] = useState('');

  const subtotal = cart.reduce(
    (sum, item) =>
      sum + Number(item.price || 0) * Number(item.qty || 1),
    0
  );

  const finalTotal = Number(total) || subtotal;
  const shipping = 0;

  const handlePlaceOrder = (event) => {
    event.preventDefault();
    setError('');

    if (cart.length === 0) {
      setError('Your cart is empty. Please add products first.');
      return;
    }

    const formData = new FormData(event.currentTarget);

    const customer = {
      fullName: formData.get('fullName'),
      phone: formData.get('phone'),
      email: formData.get('email'),
      address: formData.get('address'),
      city: formData.get('city'),
      pincode: formData.get('pincode')
    };

    const newOrder = {
      orderId: `SPS-${Date.now()}`,
      orderDate: new Date().toISOString(),
      customer,
      paymentMethod,
      items: cart.map((item) => ({ ...item })),
      subtotal,
      shipping,
      total: finalTotal
    };

    // Save order in browser localStorage
    try {
      const previousOrders = JSON.parse(
        localStorage.getItem('spadedaps_orders') || '[]'
      );

      const orders = Array.isArray(previousOrders)
        ? previousOrders
        : [];

      orders.push(newOrder);

      localStorage.setItem(
        'spadedaps_orders',
        JSON.stringify(orders)
      );
    } catch (err) {
      setError('Unable to save your order. Please try again.');
      return;
    }

    // Remove ordered products from the cart
    cart.forEach((item) => removeFromCart(item));

    setOrder(newOrder);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // ORDER SUCCESS SCREEN
  if (order) {
    return (
      <main className="checkout-success">
        <div className="success-icon">✓</div>

        <span>ORDER CONFIRMED</span>

        <h1>Thank You for Shopping!</h1>

        <p>
          Your order has been placed successfully.
        </p>

        <p>
          Order ID: <strong>{order.orderId}</strong>
        </p>

        <p>
          Total Paid / Payable: ₹{order.total.toLocaleString('en-IN')}
        </p>

        <Link to="/home" className="checkout-button">
          CONTINUE SHOPPING
        </Link>
      </main>
    );
  }

  // EMPTY CART SCREEN
  if (cart.length === 0) {
    return (
      <main className="checkout-page">
        <header className="checkout-header">
          <Link to="/home" className="checkout-brand">
            SpadedapS
          </Link>
          <span>SECURE CHECKOUT</span>
        </header>

        <div className="checkout-container">
          <div className="checkout-success">
            <div className="success-icon">!</div>
            <h1>Your Cart is Empty</h1>
            <p>Add some products before proceeding to checkout.</p>

            <Link to="/home" className="checkout-button">
              CONTINUE SHOPPING
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="checkout-page">

      {/* CHECKOUT HEADER */}
      <header className="checkout-header">
        <Link to="/home" className="checkout-brand">
          SpadedapS
        </Link>

        <span>SECURE CHECKOUT</span>
      </header>

      <div className="checkout-container">

        {/* PAGE HEADING */}
        <div className="checkout-heading">
          <p>ALMOST YOURS</p>
          <h1>Checkout</h1>
          <span>Complete your details to place your order.</span>
        </div>

        <form onSubmit={handlePlaceOrder}>

          <div className="checkout-layout">

            <div className="checkout-main">

              {/* YOUR PRODUCTS */}
              <section className="checkout-section">

                <div className="checkout-section-heading">
                  <span>01</span>
                  <div>
                    <h2>Your Products</h2>
                    <p>Review your selected items.</p>
                  </div>
                </div>

                <div className="checkout-products">
                  {cart.map((item, index) => (
                    <div
                      className="checkout-product"
                      key={item.cartKey || item.id || `${item.name}-${index}`}
                    >
                      <div className="checkout-product-image">
                        {(item.image || item.img) ? (
                          <img
                            src={item.image || item.img}
                            alt={item.name || item.title || 'Product'}
                          />
                        ) : (
                          <span>S</span>
                        )}
                      </div>

                      <div className="checkout-product-info">
                        <h3>{item.name || item.title}</h3>

                        <p>Quantity: {item.qty || 1}</p>

                        <p>Price: ₹{item.price}</p>
                      </div>

                      <strong>
                        ₹{(
                          Number(item.price || 0) *
                          Number(item.qty || 1)
                        ).toLocaleString('en-IN')}
                      </strong>
                    </div>
                  ))}
                </div>

              </section>

              {/* DELIVERY ADDRESS */}
              <section className="checkout-section">

                <div className="checkout-section-heading">
                  <span>02</span>
                  <div>
                    <h2>Delivery Details</h2>
                    <p>Where should we deliver your order?</p>
                  </div>
                </div>

                <div className="checkout-form-grid">

                  <div className="checkout-field">
                    <label>Full Name *</label>
                    <input
                      type="text"
                      name="fullName"
                      placeholder="Enter your full name"
                      required
                    />
                  </div>

                  <div className="checkout-field">
                    <label>Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="10-digit mobile number"
                      pattern="[0-9]{10}"
                      maxLength="10"
                      required
                    />
                  </div>

                  <div className="checkout-field full">
                    <label>Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      placeholder="Enter your email"
                      required
                    />
                  </div>

                  <div className="checkout-field full">
                    <label>Full Address *</label>
                    <input
                      type="text"
                      name="address"
                      placeholder="House number, street, area"
                      required
                    />
                  </div>

                  <div className="checkout-field">
                    <label>City *</label>
                    <input
                      type="text"
                      name="city"
                      placeholder="Enter your city"
                      required
                    />
                  </div>

                  <div className="checkout-field">
                    <label>PIN Code *</label>
                    <input
                      type="text"
                      name="pincode"
                      placeholder="6-digit PIN code"
                      pattern="[0-9]{6}"
                      maxLength="6"
                      required
                    />
                  </div>

                </div>
              </section>

              {/* PAYMENT METHOD */}
              <section className="checkout-section">

                <div className="checkout-section-heading">
                  <span>03</span>
                  <div>
                    <h2>Payment Method</h2>
                    <p>Choose how you would like to pay.</p>
                  </div>
                </div>

                <div className="payment-options">

                  <label
                    className={`payment-option ${
                      paymentMethod === 'cod' ? 'selected' : ''
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value="cod"
                      checked={paymentMethod === 'cod'}
                      onChange={() => setPaymentMethod('cod')}
                    />

                    <div>
                      <strong>Cash on Delivery</strong>
                      <p>Pay when your order arrives.</p>
                    </div>

                    <span>COD</span>
                  </label>

                  <label
                    className={`payment-option ${
                      paymentMethod === 'upi' ? 'selected' : ''
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value="upi"
                      checked={paymentMethod === 'upi'}
                      onChange={() => setPaymentMethod('upi')}
                    />

                    <div>
                      <strong>UPI Payment</strong>
                      <p>Demo payment option.</p>
                    </div>

                    <span>UPI</span>
                  </label>

                  <label
                    className={`payment-option ${
                      paymentMethod === 'card' ? 'selected' : ''
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value="card"
                      checked={paymentMethod === 'card'}
                      onChange={() => setPaymentMethod('card')}
                    />

                    <div>
                      <strong>Credit / Debit Card</strong>
                      <p>Demo payment option.</p>
                    </div>

                    <span>CARD</span>
                  </label>

                </div>

                <p className="payment-demo-note">
                  This is a demo checkout. No real payment is processed.
                </p>

              </section>

            </div>

            {/* ORDER SUMMARY */}
            <aside className="checkout-summary">

              <h2>Order Summary</h2>

              <div className="summary-row">
                <span>Products ({cart.length})</span>
                <span>₹{subtotal.toLocaleString('en-IN')}</span>
              </div>

              <div className="summary-row">
                <span>Shipping</span>
                <span>FREE</span>
              </div>

              <div className="summary-divider"></div>

              <div className="summary-total">
                <span>Total</span>
                <strong>
                  ₹{finalTotal.toLocaleString('en-IN')}
                </strong>
              </div>

              <p className="summary-tax">
                Shipping is free on this order.
              </p>

              {error && (
                <p className="checkout-error">{error}</p>
              )}

              <button
                type="submit"
                className="checkout-button"
              >
                PLACE ORDER · ₹{finalTotal.toLocaleString('en-IN')}
              </button>

              <p className="secure-note">
                Your order details are saved securely in this demo.
              </p>

              <Link to="/home" className="back-shopping">
                ← Continue Shopping
              </Link>

            </aside>

          </div>
        </form>
      </div>
    </main>
  );
}
