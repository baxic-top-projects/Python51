import AppRoutes from './routes/AppRoutes';
import { ChatProvider } from './context/ChatContext';
import { ThemeProvider } from './context/ThemeContext';
import ErrorBoundary from './components/ErrorBoundary';

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <div className="app-container">
          <ChatProvider>
            <AppRoutes />
          </ChatProvider>
        </div>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
