import { lazy, Suspense } from 'react';
import { Routes, Route, NavLink, Link } from 'react-router-dom';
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

export default function App() {
  const { user, logout } = useAuth();

  return (
    <>
      <nav className='nav'>
        <Link to='/' className='nav-brand'>
          <span className='nav-brand-dot' aria-hidden='true' />
          CampusConnect
        </Link>
        <NavLink to='/' end className={navClass}>Home</NavLink>
        <NavLink to='/predict' className={navClass}>Placement Predictor</NavLink>
        {user && user.role === 'admin' && (
          <NavLink to='/create' className={navClass}>Create Event</NavLink>
        )}
        <span className='spacer' />
        {user ? (
          <>
            <span className='nav-user'>
              Hi, {user.name}
              <span className={`role-badge ${user.role}`}>
                {user.role === 'admin' ? 'Admin' : 'Student'}
              </span>
            </span>
            <button className='link-button' onClick={logout}>Logout</button>
          </>
        ) : (
          <>
            <NavLink to='/login' className={navClass}>Login</NavLink>
            <NavLink to='/register' className={navClass}>Register</NavLink>
          </>
        )}
      </nav>
      <Suspense fallback={<main className='container'><p className='muted'>Loading page...</p></main>}>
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
    </>
  );
}
