import { lazy, Suspense } from 'react';
import { Routes, Route, NavLink, Link } from 'react-router-dom';
import { Calendar, Sparkles, Plus, LogOut, LogIn, UserPlus } from 'lucide-react';
import Home from './pages/Home';
import ProtectedRoute from './components/ProtectedRoute';
import { useAuth } from './AuthContext';

// These pages are downloaded only when the user visits them
const EventDetails = lazy(() => import('./pages/EventDetails'));
const CreateEvent = lazy(() => import('./pages/CreateEvent'));
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));
const Predict = lazy(() => import('./pages/Predict'));

const navClass = ({ isActive }) => (isActive ? 'nav-link active' : 'nav-link');

function getInitials(name = '') {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || '')
    .join('') || 'U';
}

export default function App() {
  const { user, logout } = useAuth();

  return (
    <div className='app-shell'>
      <nav className='nav'>
        <div className='nav-inner'>
          <Link to='/' className='nav-brand'>
            <span className='nav-brand-icon' aria-hidden='true'>
              <Sparkles size={17} />
            </span>
            CampusConnect
          </Link>

          <div className='nav-links'>
            <NavLink to='/' end className={navClass}>
              <Calendar size={15} />
              Explore Events
            </NavLink>
            <NavLink to='/predict' className={navClass}>
              <Sparkles size={15} />
              Placement AI
            </NavLink>
            {user && user.role === 'admin' && (
              <NavLink to='/create' className={navClass}>
                <Plus size={15} />
                Create Event
              </NavLink>
            )}
          </div>

          <span className='spacer' />

          {user ? (
            <div className='nav-user-group'>
              <span className='nav-avatar' aria-hidden='true'>
                {getInitials(user.name)}
              </span>
              <span className='nav-username'>{user.name}</span>
              <span className={`role-badge ${user.role}`}>
                {user.role === 'admin' ? 'ADMIN' : 'STUDENT'}
              </span>
              <button className='nav-logout' onClick={logout}>
                <LogOut size={14} />
                Logout
              </button>
            </div>
          ) : (
            <div className='nav-links'>
              <NavLink to='/login' className={navClass}>
                <LogIn size={15} />
                Login
              </NavLink>
              <NavLink to='/register' className={navClass}>
                <UserPlus size={15} />
                Register
              </NavLink>
            </div>
          )}
        </div>
      </nav>

      <div className='app-main'>
        <Suspense
          fallback={
            <main className='container'>
              <p className='muted'>Loading page...</p>
            </main>
          }
        >
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/events/:id' element={<EventDetails />} />
            <Route
              path='/create'
              element={
                <ProtectedRoute role='admin'>
                  <CreateEvent />
                </ProtectedRoute>
              }
            />
            <Route path='/login' element={<Login />} />
            <Route path='/register' element={<Register />} />
            <Route path='/predict' element={<Predict />} />
            <Route path='*' element={<main className='container'><p>Page not found</p></main>} />
          </Routes>
        </Suspense>
      </div>

      <footer className='app-footer'>
        <div className='app-footer-inner'>
          <span>CampusConnect · Campus Events &amp; Placement AI</span>
          <span>Built with React, Express, PostgreSQL &amp; FastAPI</span>
        </div>
      </footer>
    </div>
  );
}
