


import { useEffect, useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import './BillingPage.css';

function BillingPage() {
  const [cart, setCart] = useState([]);
  const [billingData, setBillingData] = useState(null); // 👈 Backend checkout data
  const [customer, setCustomer] = useState({ name: '', mobile: '', gstin: '' });
  const [payment, setPayment] = useState({ mode: 'CASH', paidAmount: 0 });

  // 👈 FIXED: Read from ShopPage's localStorage key
  useEffect(() => {
    try {
      // Try new ShopPage key first
      const shopPageData = JSON.parse(localStorage.getItem('billingCart') || '{}');
      
      if (shopPageData.items && shopPageData.items.length > 0) {
        setCart(shopPageData.items);
        setBillingData(shopPageData);
      } else {
        // Fallback to old key
        const oldData = JSON.parse(localStorage.getItem('billing_cart') || '[]');
        setCart(oldData);
      }
    } catch (error) {
      console.error('Cart load error:', error);
      setCart([]);
    }
  }, []);

  // const gstAmount = (item) => (item.price * item.quantity * (item.gstRate || 0)) / 100;
  // const subTotal = cart.reduce((s, i) => s + i.price * i.quantity, 0);
  // const totalGST = cart.reduce((s, i) => s + gstAmount(i), 0);
  // const grandTotal = billingData?.total || (subTotal + totalGST); // 👈 Use backend total first

  const gstAmount = (item) => (item.price * item.quantity * (item.gstRate || 0)) / 100;
  const subTotal = cart.reduce((s, i) => s + i.price * i.quantity, 0);
  const totalGST = cart.reduce((s, i) => s + gstAmount(i), 0);
  // 👈 FIXED: Remove billingData?.total - Always use accurate GST calculation
  const grandTotal = subTotal + totalGST;


  const generateInvoice = async () => {
    if (!customer.name || !customer.mobile) {
      alert('Please fill customer name and mobile');
      return;
    }

    const payload = {
      customer,
      items: cart.map(i => ({
        productId: i.id,
        quantity: i.quantity,
        price: i.price,
        gstRate: i.gstRate || 0
      })),
      payment,
      totalAmount: grandTotal
    };

    try {
      await axios.post('http://localhost:9090/api/invoice/create', payload);
      
      // 👈 YOUR REVENUE UPDATE LOGIC (PERFECT!)
      const currentRevenue = parseFloat(localStorage.getItem("totalRevenue") || "0");
      localStorage.setItem("totalRevenue", (currentRevenue + grandTotal).toString());

      // Update revenueHistory (for bar chart)
      const revHistory = JSON.parse(localStorage.getItem("revenueHistory") || "[]");
      revHistory.push({
        day: new Date().toLocaleDateString('en-US', { weekday: 'short' }),
        revenue: grandTotal
      });
      localStorage.setItem("revenueHistory", JSON.stringify(revHistory.slice(-30)));

      // Update recentActivity (for tables)
      const activity = JSON.parse(localStorage.getItem("recentActivity") || "[]");
      activity.unshift({
        action: `+₹${grandTotal.toLocaleString()} Sale (${cart.length} items)`,
        time: "Just now"
      });
      localStorage.setItem("recentActivity", JSON.stringify(activity.slice(-10)));

      toast.success('✅ Invoice Generated Successfully!');
      
      // Clear billing data
      localStorage.removeItem('billingCart');
      localStorage.removeItem('billing_cart');
      
      // 👈 RELOAD TO UPDATE DASHBOARD REALTIME
      window.location.href = '/dashboard';
      
    } catch (error) {
      console.error('Invoice error:', error);
      alert('Failed to generate invoice');
    }
  };

  return (
    <div className="billing-page">
      <div className="billing-container">
        <div className="page-header">
          <h2>Billing <span className="item-count">({cart.length} items)</span></h2>
        </div>

        <div className="customer-section">
          <h3 className="section-title">Customer Details</h3>
          <div className="customer-form">
            <input 
              className="form-input" 
              placeholder="Customer Name *" 
              value={customer.name}
              onChange={e => setCustomer({ ...customer, name: e.target.value })}
            />
            <input 
              className="form-input" 
              placeholder="Mobile Number *" 
              value={customer.mobile}
              onChange={e => setCustomer({ ...customer, mobile: e.target.value })}
            />
            <input 
              className="form-input" 
              placeholder="GSTIN (Optional)" 
              value={customer.gstin}
              onChange={e => setCustomer({ ...customer, gstin: e.target.value })}
            />
          </div>
        </div>

        <div className="items-section">
          {cart.length === 0 ? (
            <div className="empty-state">
              <span>🛒</span>
              <p>No items in cart. Add products from Shop page first.</p>
            </div>
          ) : (
            <table className="invoice-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Qty</th>
                  <th>Rate</th>
                  <th>GST%</th>
                  <th>Amount</th>
                </tr>
              </thead>
              <tbody>
                {cart.map((i) => (
                  <tr key={i.id}>
                    <td className="product-name">{i.name}</td>
                    <td>{i.quantity}</td>
                    <td className="price-highlight">₹{i.price?.toFixed(2) || '0'}</td>
                    <td className="gst-highlight">{i.gstRate || 0}%</td>
                    <td className="price-highlight">
                      ₹{(i.price * i.quantity + gstAmount(i)).toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        <div className="total-section">
          <div className="total-row">
            <span className="total-label">Sub Total</span>
            <span className="total-value">₹{subTotal.toFixed(2)}</span>
          </div>
          <div className="total-row">
            <span className="total-label">GST Amount</span>
            <span className="total-value">₹{totalGST.toFixed(2)}</span>
          </div>
          <div className="total-row grand-total-row">
            <span className="grand-total-label">Grand Total</span>
            <span className="grand-total-value">₹{grandTotal.toFixed(2)}</span>
          </div>

          <div className="payment-section">
            <div className="payment-group">
              <select 
                className="payment-select" 
                value={payment.mode}
                onChange={e => setPayment({ ...payment, mode: e.target.value })}
              >
                <option>CASH</option>
                <option>UPI</option>
                <option>CARD</option>
                <option>BANK</option>
              </select>
              <input 
                type="number" 
                className="paid-input" 
                placeholder="Paid Amount"
                value={payment.paidAmount}
                onChange={e => setPayment({ ...payment, paidAmount: parseFloat(e.target.value) || 0 })}
              />
            </div>
            <button 
              className="generate-btn" 
              onClick={generateInvoice}
              disabled={!customer.name || !customer.mobile}
            >
              Generate Invoice
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BillingPage;
