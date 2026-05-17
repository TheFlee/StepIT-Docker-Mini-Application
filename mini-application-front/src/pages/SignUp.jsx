import { useState } from 'react';
import { Check, LoaderCircle } from 'lucide-react';
import { signUp } from '../services/authApi.js';

export default function SignUp({ onRegistered }) {
  const [form, setForm] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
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
      await signUp(form);
      setStatus({ type: 'success', message: 'Account created. You can sign in now.' });
      window.setTimeout(onRegistered, 700);
    } catch (error) {
      setStatus({ type: 'error', message: error.message });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="auth-form" onSubmit={handleSubmit}>
      <div className="form-heading">
        <p className="eyebrow">Start here</p>
        <h2>Sign up</h2>
      </div>

      <label>
        <span>Username</span>
        <input name="username" type="text" value={form.username} onChange={updateField} required />
      </label>

      <label>
        <span>Email</span>
        <input
          name="email"
          type="email"
          value={form.email}
          onChange={updateField}
          autoComplete="email"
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
          autoComplete="new-password"
          minLength={6}
          required
        />
      </label>

      <label>
        <span>Confirm password</span>
        <input
          name="confirmPassword"
          type="password"
          value={form.confirmPassword}
          onChange={updateField}
          autoComplete="new-password"
          minLength={6}
          required
        />
      </label>

      {status.message && <p className={`status ${status.type}`}>{status.message}</p>}

      <button className="primary-button" type="submit" disabled={isSubmitting}>
        {isSubmitting ? <LoaderCircle className="spin" size={18} /> : <Check size={18} />}
        Sign Up
      </button>
    </form>
  );
}
