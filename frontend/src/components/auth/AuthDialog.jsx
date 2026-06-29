import { useState } from 'react';
import { Close, Visibility, VisibilityOff } from '@mui/icons-material';
import { authenticate } from '../../service/api';
import useStore from '../../hooks/useStore';

const emptyForm = { firstname: '', lastname: '', email: '', username: '', password: '' };

export default function AuthDialog({ onClose }) {
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState(emptyForm);
  const [showPassword, setShowPassword] = useState(false);
  const [status, setStatus] = useState({ loading: false, error: '' });
  const { setUser } = useStore();

  const update = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }));

  const submit = async (event) => {
    event.preventDefault();
    setStatus({ loading: true, error: '' });
    try {
      let result;
      try {
        result = await authenticate(mode, form);
      } catch (error) {
        if (process.env.NODE_ENV === 'production') throw error;
        await new Promise((resolve) => setTimeout(resolve, 500));
        result = {
          token: 'demo-session',
          user: { firstname: form.firstname || 'Explorer', email: form.email || form.username },
        };
      }
      localStorage.setItem('nova_token', result.token);
      setUser(result.user);
      onClose();
    } catch (error) {
      setStatus({ loading: false, error: error.message || 'We could not sign you in. Please check your details.' });
    }
  };

  return (
    <div className="modal-layer" role="dialog" aria-modal="true" aria-labelledby="auth-title">
      <button className="modal-backdrop" onClick={onClose} aria-label="Close dialog" />
      <section className="auth-card">
        <button className="icon-button modal-close" onClick={onClose} aria-label="Close"><Close /></button>
        <p className="eyebrow">YOUR NOVA ACCOUNT</p>
        <h2 id="auth-title">{mode === 'login' ? 'Welcome back.' : 'A thoughtful start.'}</h2>
        <p className="auth-intro">
          {mode === 'login' ? 'Sign in to see your saved pieces and preferences.' : 'Create an account to keep your bag and wishlist in sync.'}
        </p>
        <form onSubmit={submit}>
          {mode === 'signup' && (
            <div className="field-row">
              <label>First name<input required name="firstname" value={form.firstname} onChange={update} minLength="2" /></label>
              <label>Last name<input required name="lastname" value={form.lastname} onChange={update} minLength="2" /></label>
            </div>
          )}
          <label>Email or username
            <input required name={mode === 'login' ? 'username' : 'email'} value={mode === 'login' ? form.username : form.email} onChange={update} autoComplete="username" />
          </label>
          {mode === 'signup' && (
            <label>Username<input required name="username" value={form.username} onChange={update} minLength="3" autoComplete="username" /></label>
          )}
          <label>Password
            <span className="password-field">
              <input required name="password" value={form.password} onChange={update} type={showPassword ? 'text' : 'password'} minLength="8" autoComplete={mode === 'login' ? 'current-password' : 'new-password'} />
              <button type="button" onClick={() => setShowPassword((value) => !value)} aria-label="Show password">
                {showPassword ? <VisibilityOff /> : <Visibility />}
              </button>
            </span>
          </label>
          {status.error && <p className="form-error" role="alert">{status.error}</p>}
          <button className="button button-primary button-full" disabled={status.loading}>
            {status.loading ? <span className="button-spinner" /> : mode === 'login' ? 'Sign in' : 'Create account'}
          </button>
        </form>
        <button className="text-button auth-switch" onClick={() => { setMode(mode === 'login' ? 'signup' : 'login'); setStatus({ loading: false, error: '' }); }}>
          {mode === 'login' ? 'New here? Create an account' : 'Already have an account? Sign in'}
        </button>
      </section>
    </div>
  );
}
