import { LogOut } from 'lucide-react';

export default function Welcome({ username, onSignOut }) {
  return (
    <section className="welcome-panel">
      <p className="eyebrow">Authenticated</p>
      <h2>Welcome, {username}!</h2>
      <button className="secondary-button" type="button" onClick={onSignOut}>
        <LogOut size={18} />
        Sign out
      </button>
    </section>
  );
}
