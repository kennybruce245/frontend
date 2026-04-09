import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Payment() {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [method, setMethod] = useState("credit");
  const [form, setForm] = useState({ cardNumber: "", expiry: "", cvv: "", provider: "MTN", phone: "" });

  useEffect(() => {
    const saved = localStorage.getItem("iwacuCart");
    setCartItems(saved ? JSON.parse(saved) : []);
  }, []);

  const total = cartItems.reduce((sum, item) => sum + Number(item.price.replace(/[^0-9]/g, "")), 0);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (cartItems.length === 0) {
      return;
    }
    alert(`Payment successful via ${method === "credit" ? "Credit Card" : "Mobile Money"}. Thank you!`);
    localStorage.removeItem("iwacuCart");
    navigate("/gallery");
  };

  if (cartItems.length === 0) {
    return (
      <div className="page page-center">
        <div className="payment-panel">
          <h2>No items in cart</h2>
          <p>Your cart is empty. Add a painting first to continue.</p>
          <button className="primary-btn" onClick={() => navigate("/gallery")}>Back to Gallery</button>
        </div>
      </div>
    );
  }

  return (
    <div className="page page-center">
      <div className="payment-panel">
        <h2>Complete your purchase</h2>
        <div className="payment-summary">
          <h3>Order Summary</h3>
          <div className="summary-list">
            {cartItems.map((item) => (
              <div key={item.id} className="summary-item">
                <span>{item.title}</span>
                <strong>{item.price}</strong>
              </div>
            ))}
          </div>
          <div className="summary-total">
            <span>Total</span>
            <strong>${total}</strong>
          </div>
        </div>

        <form className="payment-form" onSubmit={handleSubmit}>
          <div className="payment-methods">
            <label>
              <input type="radio" name="method" value="credit" checked={method === "credit"} onChange={() => setMethod("credit")} />
              Credit Card
            </label>
            <label>
              <input type="radio" name="method" value="mobile" checked={method === "mobile"} onChange={() => setMethod("mobile")} />
              Mobile Money
            </label>
          </div>

          {method === "credit" ? (
            <>
              <input className="form-input" type="text" name="cardNumber" value={form.cardNumber} onChange={handleChange} placeholder="Card Number" />
              <div style={{ display: 'flex', gap: '1rem' }}>
                <input className="form-input" type="text" name="expiry" value={form.expiry} onChange={handleChange} placeholder="Expiry (MM/YY)" />
                <input className="form-input" type="text" name="cvv" value={form.cvv} onChange={handleChange} placeholder="CVV" />
              </div>
            </>
          ) : (
            <>
              <select className="form-select" name="provider" value={form.provider} onChange={handleChange}>
                <option value="MTN">MTN Mobile Money</option>
                <option value="Airtel">Airtel Money</option>
                <option value="Tigo">Tigo Cash</option>
              </select>
              <input className="form-input" type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="Phone Number" />
            </>
          )}

          <button type="submit" className="primary-btn" style={{ width: '100%', marginTop: '1rem' }}>Pay ${total}</button>
        </form>
      </div>
    </div>
  );
}
