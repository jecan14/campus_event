import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Eye, EyeOff, Zap, Lock, User } from 'lucide-react';
import { useAuth, useToast } from '../context/AppContext';
import styles from './Login.module.css';

export default function Login() {
  const { login, isAuthenticated } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/dashboard';

  const [form, setForm] = useState({ username: '', password: '' });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (isAuthenticated) {
    navigate(from, { replace: true });
    return null;
  }

  const handleSubmit = async () => {
    setError('');
    if (!form.username.trim() || !form.password.trim()) {
      setError('Please enter both username and password.');
      return;
    }
    setLoading(true);
    // Simulate async login
    await new Promise(r => setTimeout(r, 900));
    const ok = login(form.username, form.password);
    if (ok) { /* Use addToast for success message */
      addToast(`Welcome back, ${form.username}!`, 'success');
      navigate(from, { replace: true });
    } else {
      setError('Invalid credentials. Try any username/password.');
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSubmit();
  };

  const fillDemo = () => {
    setForm({ username: 'admin', password: 'campus2025' });
  };

  return (
    <div className={`${styles.page} page-enter`}>
      <div className={styles.bg} aria-hidden="true">
        <div className={styles.blob1} />
        <div className={styles.blob2} />
        <div className={styles.grid} />
      </div>

      <div className={styles.card}>
        {/* Logo */}
        <div className={styles.logoWrap}>
          <div className={styles.logoIcon}><Zap size={20} strokeWidth={2.5} /></div>
          <span className={styles.logoText}>Campus <strong>Event</strong></span>
        </div>

        <h1 className={styles.title}>Sign In</h1>
        <p className={styles.desc}>Access your event management dashboard</p>

        {/* Demo hint */}
        <button className={styles.demoHint} onClick={fillDemo} type="button">
          ✦ Click to fill demo credentials
        </button>

        {/* Fields */}
        <div className={styles.fields}>
          <div className={styles.field}>
            <label className={styles.label}>Username</label>
            <div className={styles.inputWrap}>
              <User size={16} className={styles.inputIcon} />
              <input
                className={styles.input}
                type="text"
                placeholder="Enter your username"
                value={form.username}
                onChange={e => setForm(f => ({ ...f, username: e.target.value }))}
                onKeyDown={handleKeyDown}
                autoComplete="username"
              />
            </div>
          </div>

          <div className={styles.field}>
            <label className={styles.label}>Password</label>
            <div className={styles.inputWrap}>
              <Lock size={16} className={styles.inputIcon} />
              <input
                className={styles.input}
                type={showPass ? 'text' : 'password'}
                placeholder="Enter your password"
                value={form.password}
                onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                onKeyDown={handleKeyDown}
                autoComplete="current-password"
              />
              <button
                className={styles.eyeBtn}
                type="button"
                onClick={() => setShowPass(v => !v)}
                tabIndex={-1}
              >
                {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className={styles.error}>
            <span>⚠</span> {error}
          </div>
        )}

        {/* Submit */}
        <button
          className={`${styles.submitBtn} ${loading ? styles.submitting : ''}`}
          onClick={handleSubmit}
          disabled={loading}
        >
          {loading ? (
            <>
              <span className={styles.btnSpinner} />
              Signing in…
            </>
          ) : (
            'Sign In to Dashboard'
          )}
        </button>

        <p className={styles.note}>
          Any username and password will work for this demo.
        </p>
      </div>
    </div>
  );
}
