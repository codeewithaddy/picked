import { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import PageShell from './components/layout/PageShell';
import Home from './pages/Home';
import PlayMode from './pages/PlayMode';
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
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>
    </Routes>
  );
}

export default App;
