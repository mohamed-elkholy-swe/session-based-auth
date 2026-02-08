import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
    const { user, logout } = useAuth();

    return (
        <nav className="navbar">
            <div className="logo">EventApp</div>
            <div className="links">
                {user ? (
                    <>
                        <Link to="/">Events</Link>
                        <Link to="/create">Add Event</Link>
                        <button onClick={logout}>Logout ({user})</button>
                    </>
                ) : (
                    <>
                        <Link to="/login">Login</Link>
                        <Link to="/register">Register</Link>
                    </>
                )}
            </div>
        </nav>
    );
}
