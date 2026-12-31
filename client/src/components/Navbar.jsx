import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav>
      <Link to="/" className="brand">FixLog</Link>
      {user && (
        <>
          <NavLink to="/" end>Check error</NavLink>
          <NavLink to="/entries">My fixes</NavLink>
          <NavLink to="/entries/new">Add fix</NavLink>
          <button className="secondary push" onClick={logout}>Log out</button>
        </>
      )}
    </nav>
  );
}
