import { Route, Routes } from 'react-router-dom';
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

export default function AppRoutes() {


  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="/alexei" element={<AlexeiPage />} />
        <Route path="/natalia" element={<NataliaPage />} />
      <Route path="/oleg" element={<OlegPage />} />
      <Route path="/sam" element={<SamPage />} />

      <Route path="/battleship" element={<BattleshipPage />} />
      <Route path="/battleship-multi" element={<BattleshipMultiplayerPage />} />
      <Route path="/snake" element={<SnakeGamePage />} />
      <Route path="/auth" element={<AuthPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/jokes" element={<JokesPage />} />
      <Route path="/profile" element={<ProfilePage />} />
      </Route>
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
