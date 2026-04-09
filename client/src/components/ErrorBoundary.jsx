import React from 'react';
import './ErrorBoundary.css';
import { Link } from 'react-router-dom';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    this.setState({
      error: error,
      errorInfo: errorInfo
    });
    
    // Логирование ошибки в консоль (в продакшене можно отправлять на сервер)
    console.error('ErrorBoundary caught an error:', error, errorInfo);
  }

  handleReload = () => {
    // Попытка восстановления путем перезагрузки страницы
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-boundary">
          <div className="error-boundary-content">
            <h1 className="error-boundary-title">Что-то пошло не так</h1>
            <p className="error-boundary-text">
              Извините, произошла ошибка при загрузке этой части приложения.
            </p>
            
            <div className="error-boundary-actions">
              <button 
                className="error-boundary-button error-boundary-reload"
                onClick={this.handleReload}
              >
                Перезагрузить страницу
              </button>
              <Link 
                to="/" 
                className="error-boundary-button error-boundary-home"
              >
                Вернуться на главную
              </Link>
            </div>
            
            {/* В режиме разработки показываем детали ошибки */}
            {process.env.NODE_ENV === 'development' && (
              <details className="error-boundary-details">
                <summary>Подробности об ошибке</summary>
                <div className="error-boundary-stack">
                  <p><strong>Ошибка:</strong> {this.state.error?.toString()}</p>
                  <p><strong>Stack trace:</strong></p>
                  <pre>{this.state.errorInfo?.componentStack}</pre>
                </div>
              </details>
            )}
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;