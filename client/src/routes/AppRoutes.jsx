import { Route, Routes } from 'react-router-dom';
import Layout from '../components/Layout';
import HomePage from '../pages/HomePage';
import BattleshipPage from '../pages/BattleshipPage';
import BattleshipMultiplayerPage from '../pages/BattleshipMultiplayerPage';
import MePage from '../pages/MePage';
import AlexeiPage from '../pages/AlexeiPage';
import NataliaPage from '../pages/NataliaPage';
import OlegPage from '../pages/OlegPage';
import SemenPage from '../pages/SemenPage';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="/alexei" element={<AlexeiPage />} />
        <Route path="/natalia" element={<NataliaPage />} />
      <Route path="/oleg" element={<OlegPage />} />
      <Route path="/semen" element={<SemenPage />} />
      <Route path="/battleship" element={<BattleshipPage />} />
      <Route path="/battleship-multi" element={<BattleshipMultiplayerPage />} />
      </Route>
    </Routes>
  );
}
