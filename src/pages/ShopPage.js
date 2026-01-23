
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import Sidebar from "../components/Sidebar";
import "./ShopPage.css";

function ShopPage() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cartLoading, setCartLoading] = useState({});
  const navigate = useNavigate();

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await axios.get("http://localhost:9090/api/inventory/all");
      setProducts(response.data || []);
    } catch (error) {
      console.error("Failed to fetch products:", error);
      toast.error("❌ Failed to load products");
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  const checkout = async () => {
    if (cart.length === 0) {
      toast.warning("📦 Cart is empty!");
      return;
    }

    try {
      setLoading(true);
      const cartItemsArray = cart.map(item => ({
        id: item.id,
        quantity: item.quantity,
        price: item.price
      }));

      const response = await axios.post(
        "http://localhost:9090/api/inventory/checkout", 
        cartItemsArray
      );

      toast.success(`✅ Checkout processed! Total: ₹${response.data?.total?.toLocaleString() || '0'}`);
      
      localStorage.setItem('billingCart', JSON.stringify({
        items: cart,
        total: response.data?.total || 0,
        checkoutId: Date.now()
      }));

      setCart([]);
      await fetchProducts();
      navigate('/billingpage');
    } catch (error) {
      console.error("Checkout error:", error);
      const status = error.response?.status;
      if (status === 409) {
        toast.error("❌ Insufficient stock! Please update quantities.");
      } else if (status === 400) {
        toast.error("❌ Invalid request. Please check cart items.");
      } else {
        toast.error("❌ Checkout failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const addToCart = async (product) => {
    // Prevent multiple clicks
    if (cartLoading[product.id]) return;
    
    setCartLoading(prev => ({ ...prev, [product.id]: true }));
    
    try {
      const existingItem = cart.find(item => item.id === product.id);

      if (existingItem) {
        if (existingItem.quantity < product.quantity) {
          setCart(prevCart => 
            prevCart.map(item =>
              item.id === product.id 
                ? { ...item, quantity: item.quantity + 1 }
                : item
            )
          );
          toast.info(`✅ ${product.name} quantity increased!`);
        } else {
          toast.warning(`⚠️ Only ${product.quantity} items in stock!`);
        }
      } else if (product.quantity > 0) {
        setCart(prevCart => [...prevCart, { ...product, quantity: 1 }]);
        toast.info(`✅ ${product.name} added to cart!`);
      } else {
        toast.warning(`⚠️ ${product.name} is out of stock!`);
      }
    } finally {
      setCartLoading(prev => ({ ...prev, [product.id]: false }));
    }
  };

  const updateCartQuantity = (id, newQuantity) => {
    const product = products.find(p => p.id === id);
    if (!product) return;

    if (newQuantity > product.quantity) {
      toast.warning(`⚠️ Only ${product.quantity} items in stock!`);
      return;
    }

    if (newQuantity <= 0) {
      removeFromCart(id);
      return;
    }

    setCart(prevCart =>
      prevCart.map(item => 
        item.id === id 
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  };

  const removeFromCart = (id) => {
    setCart(prevCart => prevCart.filter(item => item.id !== id));
    toast.info("🗑️ Item removed from cart");
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity || 0), 0);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Loading state
  if (loading && products.length === 0) {
    return (
      <div className="shop-page">
        <Sidebar />
        <main className="main-content">
          <div className="loading">
            <div className="loading-spinner"></div>
            <p>Loading products...</p>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="shop-page">
      <Sidebar />
      <main className="main-content">
        {/* Header */}
        <header className="shop-header">
          <h1>🛒 Shop</h1>
          <div className="cart-info">
            <svg className="cart-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" width="20" height="20">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1 4h10l-1-4m0 0v4a2 2 0 002 2h2a2 2 0 002-2v-4m0 0h-2M7 13h10" />
            </svg>
            <div className="cart-badge">
              <span className="cart-count">{cart.length}</span>
              Cart ({cart.length})
              {cart.length > 0 && (
                <span className="cart-total">• ₹{getCartTotal().toLocaleString()}</span>
              )}
            </div>
          </div>
        </header>

        <div className="shop-grid">
          {/* Products Section */}
          <section className="products-section" aria-label="Products">
            <header className="section-header">
              <h2>Available Products ({products.length})</h2>
            </header>
            
            {products.length === 0 ? (
              <div className="empty-state" role="alert" aria-live="polite">
                <div className="empty-icon">📦</div>
                <h3>No Products Available</h3>
                <p>Please check back later for new inventory.</p>
              </div>
            ) : (
              <div className="products-grid" role="list">
                {products.map(product => (
                  <article key={product.id} className="product-card" tabIndex={0} role="listitem">
                    <div className="product-image-container">
                      {product.imageUrl ? (
                        <img 
                          src={product.imageUrl} 
                          alt={product.name}
                          className="product-image"
                          loading="lazy"
                          onError={(e) => {
                            e.target.style.display = 'none';
                            e.target.parentNode.querySelector('.image-placeholder')?.style.setProperty('display', 'flex');
                          }}
                        />
                      ) : null}
                      <div className="image-placeholder">
                        <svg fill="currentColor" viewBox="0 0 24 24" width="48" height="48">
                          <path d="M21 19V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2zM12 9a3 3 0 1 1 0 6 3 3 0 0 1 0-6zm-1 3a1 1 0 1 0 2 0 1 1 0 0 1 0 0z"/>
                        </svg>
                      </div>
                    </div>
                    
                    <div className="product-info">
                      <h3 className="product-name">{product.name}</h3>
                      <div className="product-price">
                        <span className="price">₹{Number(product.price || 0).toLocaleString()}</span>
                        {product.gstRate > 0 && (
                          <span className="gst">+{product.gstRate}% GST</span>
                        )}
                      </div>
                      <div className={`stock-status ${product.quantity === 0 ? 'out-of-stock' : product.quantity < 10 ? 'low-stock' : 'in-stock'}`}>
                        <span className="stock-label">Stock:</span>
                        <span className="stock-count">{product.quantity || 0}</span>
                      </div>
                      <button 
                        className={`add-cart-btn ${cartLoading[product.id] ? 'loading' : ''}`}
                        onClick={() => addToCart(product)}
                        disabled={product.quantity <= 0 || loading}
                        aria-label={`Add ${product.name} to cart, ${product.quantity} available`}
                      >
                        {cartLoading[product.id] ? (
                          <>
                            <div className="spinner" aria-hidden="true"></div>
                            Adding...
                          </>
                        ) : (
                          <>
                            <svg className="add-cart-icon" fill="currentColor" viewBox="0 0 24 24" width="16" height="16">
                              <path d="M5 12h14m-7-7v14"/>
                            </svg>
                            Add to Cart
                          </>
                        )}
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>

          {/* Cart Sidebar */}
          <aside className="cart-section" aria-label="Shopping cart">
            <header className="section-header">
              <h2>
                <svg className="section-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" width="24" height="24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/>
                </svg>
                Shopping Cart ({cart.length})
              </h2>
            </header>

            {cart.length === 0 ? (
              <div className="empty-cart-message" role="status" aria-live="polite">
                <div className="empty-cart-icon" aria-hidden="true">🛍️</div>
                <h3 className="empty-cart-title">Your cart is empty</h3>
                <p className="empty-cart-subtitle">
                  Browse products above to get started!
                </p>
                <button 
                  className="browse-btn"
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  type="button"
                >
                  <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M21 7L9 19l-5-5m11 0h6m-6 0v6"/>
                  </svg>
                  Browse Products
                </button>
              </div>
            ) : (
              <>
                <div className="cart-items" role="list">
                  {cart.map(item => (
                    <div key={item.id} className="cart-item" role="listitem">
                      <div className="cart-item-image">
                        {item.imageUrl ? (
                          <img src={item.imageUrl} alt="" loading="lazy" />
                        ) : (
                          <div className="image-placeholder-small">
                            <svg fill="currentColor" viewBox="0 0 24 24" width="24" height="24">
                              <path d="M21 19V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2z"/>
                            </svg>
                          </div>
                        )}
                      </div>
                      <div className="cart-item-info">
                        <h4 className="item-name">{item.name}</h4>
                        <div className="item-price">₹{Number(item.price || 0).toLocaleString()}</div>
                      </div>
                      <div className="cart-item-controls">
                        <div className="quantity-controls">
                          <button 
                            className="qty-btn decrease"
                            onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                            disabled={loading}
                            type="button"
                            aria-label="Decrease quantity"
                          >
                            −
                          </button>
                          <span className="qty-display" aria-label={`Quantity: ${item.quantity}`}>
                            {item.quantity}
                          </span>
                          <button 
                            className="qty-btn increase"
                            onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                            disabled={loading}
                            type="button"
                            aria-label="Increase quantity"
                          >
                            +
                          </button>
                        </div>
                        <button 
                          className="remove-btn"
                          onClick={() => removeFromCart(item.id)}
                          disabled={loading}
                          type="button"
                          aria-label={`Remove ${item.name} from cart`}
                          title="Remove item"
                        >
                          <svg fill="currentColor" viewBox="0 0 24 24" width="16" height="16">
                            <path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                          </svg>
                        </button>
                      </div>
                      <div className="item-total" aria-label={`Item total: ₹${(item.price * item.quantity || 0).toLocaleString()}`}>
                        ₹{(item.price * item.quantity || 0).toLocaleString()}
                      </div>
                    </div>
                  ))}
                </div>
                
                <footer className="cart-total-section">
                  <div className="total-row">
                    <span className="total-label">Subtotal:</span>
                    <span className="total-value">₹{getCartTotal().toLocaleString()}</span>
                  </div>
                  <button 
                    className={`checkout-btn ${loading ? 'loading' : ''}`}
                    onClick={checkout}
                    disabled={loading || cart.length === 0}
                    type="button"
                  >
                    {loading ? (
                      <>
                        <div className="spinner" aria-hidden="true"></div>
                        Processing...
                      </>
                    ) : (
                      `📄 Proceed to Billing (₹${getCartTotal().toLocaleString()})`
                    )}
                  </button>
                </footer>
              </>
            )}
          </aside>
        </div>
      </main>
    </div>
  );
}

export default ShopPage;
