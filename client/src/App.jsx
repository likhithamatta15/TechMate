import { Link, Navigate, Route, Routes } from 'react-router-dom';
import { useAuth } from './context/Auth.jsx';
import AuthPage from './pages/AuthPage.jsx';
import Browse from './pages/Browse.jsx';
import Student from './pages/Student.jsx';
import Profile from './pages/Profile.jsx';
import Requests from './pages/Requests.jsx';
import Demand from './pages/Demand.jsx';

export default function App() {
  const { user, loading, logout } = useAuth();
  if (loading) return <main><p>Loading…</p></main>;
  return (
    <>
      <header>
        <strong>TechMate</strong>
        {user && <nav>
          <Link to="/">Browse</Link><Link to="/demand">Demand</Link><Link to="/requests">Requests</Link><Link to="/profile">My profile</Link>
          <button className="plain" onClick={logout}>Log out</button>
        </nav>}
      </header>
      <main>
        <Routes>
          {!user ? <>
            <Route path="/login" element={<AuthPage key="login" mode="login" />} />
            <Route path="/register" element={<AuthPage key="register" mode="register" />} />
            <Route path="*" element={<Navigate to="/login" />} />
          </> : <>
            <Route path="/" element={<Browse />} />
            <Route path="/students/:id" element={<Student />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/demand" element={<Demand />} />
            <Route path="/requests" element={<Requests />} />
            <Route path="*" element={<Navigate to="/" />} />
          </>}
        </Routes>
      </main>
    </>
  );
}
