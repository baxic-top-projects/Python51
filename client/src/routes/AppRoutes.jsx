import { Route, Routes, Navigate } from 'react-router-dom';
import Layout from '../components/Layout';
import HomePage from '../pages/HomePage';
import AuthPage from '../pages/AuthPage';
import RegisterPage from '../pages/RegisterPage';
import BattleshipPage from '../pages/BattleshipPage';
import BattleshipMultiplayerPage from '../pages/BattleshipMultiplayerPage';
import MePage from '../pages/MePage';
import AlexeiPage from '../pages/AlexeiPage';
import SnakeGamePage from '../pages/SnakeGamePage';
import NataliaPage from '../pages/NataliaPage';
import OlegPage from '../pages/OlegPage';
import SamPage from '../pages/SamPage';
import JokesPage from '../pages/JokesPage/JokesPage';
import ProfilePage from '../pages/ProfilePage';
import NotFoundPage from '../pages/NotFoundPage';
import { useAuth } from '../context/AuthContext';

export default function AppRoutes() {
  const { user } = useAuth();

  const ProtectedRoute = ({ children }) => {
    if (!user) {
      return <Navigate to="/auth" replace />;
    }
    return children;
  };

  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="/alexei" element={<ProtectedRoute><AlexeiPage /></ProtectedRoute>} />
        <Route path="/natalia" element={<ProtectedRoute><NataliaPage /></ProtectedRoute>} />
      <Route path="/oleg" element={<ProtectedRoute><OlegPage /></ProtectedRoute>} />
      <Route path="/sam" element={<ProtectedRoute><SamPage /></ProtectedRoute>} />

      <Route path="/battleship" element={<ProtectedRoute><BattleshipPage /></ProtectedRoute>} />
      <Route path="/battleship-multi" element={<ProtectedRoute><BattleshipMultiplayerPage /></ProtectedRoute>} />
      <Route path="/snake" element={<ProtectedRoute><SnakeGamePage /></ProtectedRoute>} />
      <Route path="/auth" element={<AuthPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/jokes" element={<JokesPage />} />
      <Route path="/profile" element={<ProfilePage />} />
      </Route>
        <Route path="*" element={<NotFoundPage />} />
      <Route/> 
    </Routes>
  );
}
