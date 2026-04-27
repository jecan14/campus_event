import { useState, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth, useTheme, useToast } from '../context/AppContext'; /* Import useToast */
import {
  CalendarDays, LayoutDashboard, Home, Moon, Sun,
  Menu, X, LogOut, LogIn, Zap
} from 'lucide-react';
import styles from './Navbar.module.css';

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { addToast } = useToast();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false); /* State for mobile menu open/close */
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* Effect to prevent body scrolling when mobile menu is open */
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  /* Handle user logout */
  const handleLogout = () => {
    logout();
    addToast('Logged out successfully', 'info');
    navigate('/');
    setMenuOpen(false);
  };

  /* Navigation links configuration */
  const navLinks = [
    { to: '/', label: 'Home', icon: <Home size={16} />, end: true },
    { to: '/events', label: 'Events', icon: <CalendarDays size={16} /> },
    ...(isAuthenticated ? [{ to: '/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={16} /> }] : []),
  ];

  return (
    <>
      <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
        <div className={styles.inner}> {/* Inner container for navbar content */}
          {/* Logo */}
          <NavLink to="/" className={styles.logo} onClick={() => setMenuOpen(false)}>
            <span className={styles.logoIcon}><Zap size={18} strokeWidth={2.5} /></span>
            <span className={styles.logoText}>Campus <strong>Event</strong></span>
          </NavLink>

          {/* Desktop links */}
          <div className={styles.links}>
            {navLinks.map(link => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  `${styles.link} ${isActive ? styles.active : ''}`
                }
              >
                {link.icon}
                {link.label}
              </NavLink>
            ))}
          </div>

          {/* Actions */}
          <div className={styles.actions}>
            <button
              className={styles.iconBtn} /* Theme toggle button */
              onClick={toggleTheme}
              title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {isAuthenticated ? (
              <div className={styles.userArea}> {/* User avatar and logout for authenticated users */}
                <div className={styles.avatar}>{user.avatar}</div>
                <button className={styles.logoutBtn} onClick={handleLogout}>
                  <LogOut size={15} />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <NavLink to="/login" className={styles.loginBtn}> {/* Login button for guests */}
                <LogIn size={15} />
                <span>Login</span>
              </NavLink>
            )}

            <button
              className={styles.hamburger}
              onClick={() => setMenuOpen(v => !v)} /* Hamburger menu button for mobile */
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile overlay */}
      <div
        className={`${styles.overlay} ${menuOpen ? styles.overlayOpen : ''}`} /* Overlay to dim content when drawer is open */
        onClick={() => setMenuOpen(false)}
      />

      {/* Mobile drawer */}
      <div className={`${styles.drawer} ${menuOpen ? styles.drawerOpen : ''}`}>
        <div className={styles.drawerHeader}> {/* Drawer header with title and close button */}
          <span className={styles.drawerTitle}>Navigation</span>
          <button className={styles.iconBtn} onClick={() => setMenuOpen(false)}>
            <X size={20} />
          </button>
        </div>
        <div className={styles.drawerLinks}>
          {navLinks.map(link => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                `${styles.drawerLink} ${isActive ? styles.active : ''}`
              }
              onClick={() => setMenuOpen(false)}
            >
              {link.icon}
              {link.label}
            </NavLink>
          ))}
        </div>
        <div className={styles.drawerFooter}> {/* Drawer footer with theme toggle and auth actions */}
          <button className={styles.themeToggle} onClick={toggleTheme}>
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
          </button>
          {isAuthenticated ? (
            <button className={styles.logoutFull} onClick={handleLogout}>
              <LogOut size={16} />
              Logout
            </button>
          ) : (
            <NavLink to="/login" className={styles.loginFull} onClick={() => setMenuOpen(false)}>
              <LogIn size={16} />
              Login
            </NavLink>
          )}
        </div>
      </div>
    </>
  );
}
