import AppRoutes from './routes/AppRoutes';
import { ChatProvider } from './context/ChatContext';
import { ThemeProvider } from './context/ThemeContext';

export default function App() {
  return (
    <ThemeProvider>
      <div className="app-container">
        <ChatProvider>
          <AppRoutes />
        </ChatProvider>
      </div>
    </ThemeProvider>
  );
}
