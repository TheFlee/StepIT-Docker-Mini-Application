import { useState } from 'react';
import { ArrowRight, LoaderCircle } from 'lucide-react';
import { signIn } from '../services/authApi.js';

export default function SignIn({ onAuthenticated, onSwitchMode }) {
  const [form, setForm] = useState({ login: '', password: '' });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateField = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: '', message: '' });

    try {
      const response = await signIn(form);
      onAuthenticated(response.username);
    } catch (error) {
      setStatus({ type: 'error', message: error.message });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="auth-form" onSubmit={handleSubmit}>
      <div className="form-heading">
        <p className="eyebrow">Welcome back</p>
        <h2>Sign in</h2>
      </div>

      <label>
        <span>Email or username</span>
        <input
          name="login"
          type="text"
          value={form.login}
          onChange={updateField}
          autoComplete="username"
          required
        />
      </label>

      <label>
        <span>Password</span>
        <input
          name="password"
          type="password"
          value={form.password}
          onChange={updateField}
          autoComplete="current-password"
          required
        />
      </label>

      {status.message && <p className={`status ${status.type}`}>{status.message}</p>}

      <button className="primary-button" type="submit" disabled={isSubmitting}>
        {isSubmitting ? <LoaderCircle className="spin" size={18} /> : <ArrowRight size={18} />}
        Sign In
      </button>

      <button className="link-button" type="button" onClick={onSwitchMode}>
        Create a new account
      </button>
    </form>
  );
}
