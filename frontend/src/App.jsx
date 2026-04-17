import { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import PageShell from './components/layout/PageShell';
import Home from './pages/Home';
import PlayMode from './pages/PlayMode';
import Daily from './pages/Daily';
import DailyMode from './pages/DailyMode';
import Leaderboard from './pages/Leaderboard';
import Profile from './pages/Profile';
import Login from './pages/Login';
import Register from './pages/Register';
import { useAuthStore } from './store/useAuthStore';

function App() {
  const { fetchUser } = useAuthStore();

  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  return (
    <Routes>
      <Route element={<PageShell />}>
        <Route path="/" element={<Home />} />
        <Route path="/play/:mode" element={<PlayMode />} />
        <Route path="/daily" element={<Daily />} />
        <Route path="/daily/:mode" element={<DailyMode />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
        <Route path="/profile/:username" element={<Profile />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>
    </Routes>
  );
}

export default App;
