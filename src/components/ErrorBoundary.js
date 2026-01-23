import React from 'react';
import { toast } from 'react-toastify';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    // Update state to show fallback UI
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    // Log error to console + toast
    console.error('ErrorBoundary caught an error:', error, errorInfo);
    toast.error('⚠️ Something went wrong. Please refresh the page.');
    
    this.setState({
      error: error,
      errorInfo: errorInfo
    });
  }

  handleRetry = () => {
    this.setState({ hasError: false, error: null, errorInfo: null });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-boundary">
          <div className="error-container">
            <div className="error-icon">🚨</div>
            <h2>Oops! Something went wrong</h2>
            <p className="error-message">
              We've encountered an unexpected error.
            </p>
            <div className="error-actions">
              <button 
                className="retry-btn" 
                onClick={this.handleRetry}
              >
                🔄 Try Again
              </button>
              <button 
                className="home-btn"
                onClick={() => window.location.href = '/home'}
              >
                🏠 Go Home
              </button>
            </div>
            <details className="error-details">
              <summary>Developer Details (Click to expand)</summary>
              <pre>{this.state.error?.toString()}</pre>
              <pre>{this.state.errorInfo?.componentStack}</pre>
            </details>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
