import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import './Home.css'; // Create this CSS file below

function Home() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isScrolled = scrollY > 50;

  return (
    <div className="home-wrapper">
      <Sidebar />
      <div className="home-content">
        {/* Hero Section */}
        <section className={`hero ${isScrolled ? 'scrolled' : ''}`}>
          <div className="hero-bg"></div>
          <div className="hero-content">
            <h1 className="hero-title">
              Smart Business Management
              <span className="highlight">BizHub</span>
            </h1>
            <p className="hero-subtitle">
              "Central Hub for Business Operations".
            </p>

            <p className="hero-subtitle">
              Streamline your inventory, sales, expenses, and operations with our all-in-one platform.
              Built for small businesses and growing enterprises.
            </p>
            <div className="hero-buttons">
              <Link to="/shoppage" className="btn btn-primary">Shop Now</Link>
              <Link to="/inventory" className="btn btn-secondary">Manage Inventory</Link>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="features">
          <div className="container">
            <h2 className="section-title">Powerful Features</h2>
            <div className="features-grid">
              <div className="feature-card">
                <div className="feature-icon">📦</div>
                <h3>Inventory Management</h3>
                <p>Real-time stock tracking, low-stock alerts, expiry management, and batch control.</p>
                <Link to="/inventory">Go to Inventory →</Link>
              </div>
              <div className="feature-card">
                <div className="feature-icon">🛒</div>
                <h3>Online Store</h3>
                <p>Professional shop with cart, checkout, and automatic stock deduction on sales.</p>
                <Link to="/shoppage">Visit Store →</Link>
              </div>
              <div className="feature-card">
                <div className="feature-icon">💰</div>
                <h3>Expense Tracking</h3>
                <p>Record expenses, generate reports, and maintain complete financial oversight.</p>
                <Link to="/addexpense">Add Expense →</Link>
              </div>
              <div className="feature-card">
                <div className="feature-icon">📊</div>
                <h3>Business Analytics</h3>
                <p>Dashboard insights, sales metrics, and portfolio overview for data-driven decisions.</p>
                <Link to="/dashboard">View Dashboard →</Link>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="stats">
          <div className="container">
            <div className="stats-grid">
              <div className="stat">
                <div className="stat-number">500+</div>
                <div className="stat-label">Products Managed</div>
              </div>
              <div className="stat">
                <div className="stat-number">24/7</div>
                <div className="stat-label">Live Monitoring</div>
              </div>
              <div className="stat">
                <div className="stat-number">100%</div>
                <div className="stat-label">Secure & Reliable</div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="cta">
          <div className="container">
            <h2>Ready to Transform Your Business?</h2>
            <p>Get started with SaaS BM today – free trial available.</p>
            <Link to="/register" className="btn btn-primary btn-large">Get Started Free</Link>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Home;
