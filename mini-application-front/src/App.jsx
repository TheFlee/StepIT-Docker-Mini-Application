import { useState } from 'react';
import { LogIn, UserPlus } from 'lucide-react';
import SignIn from './pages/SignIn.jsx';
import SignUp from './pages/SignUp.jsx';
import Welcome from './pages/Welcome.jsx';

export default function App() {
  const [view, setView] = useState('signin');
  const [username, setUsername] = useState(() => localStorage.getItem('username') ?? '');

  const handleAuthenticated = (nextUsername) => {
    localStorage.setItem('username', nextUsername);
    setUsername(nextUsername);
    setView('welcome');
  };

  const handleSignOut = () => {
    localStorage.removeItem('username');
    setUsername('');
    setView('signin');
  };

  return (
    <main className="app-shell">
      <section className="auth-stage" aria-label="Authentication">
        <section className="auth-panel">
          <header className="app-header">
            <h1>Mini Application</h1>
          </header>

          {view !== 'welcome' && (
            <div className="tab-bar" role="tablist" aria-label="Auth mode">
              <button
                className={view === 'signin' ? 'tab active' : 'tab'}
                type="button"
                onClick={() => setView('signin')}
              >
                <LogIn size={17} aria-hidden="true" />
                Sign In
              </button>
              <button
                className={view === 'signup' ? 'tab active' : 'tab'}
                type="button"
                onClick={() => setView('signup')}
              >
                <UserPlus size={17} aria-hidden="true" />
                Sign Up
              </button>
            </div>
          )}

          {view === 'signin' && (
            <SignIn onAuthenticated={handleAuthenticated} onSwitchMode={() => setView('signup')} />
          )}
          {view === 'signup' && (
            <SignUp onRegistered={() => setView('signin')} onAuthenticated={handleAuthenticated} />
          )}
          {view === 'welcome' && <Welcome username={username} onSignOut={handleSignOut} />}
        </section>
      </section>
    </main>
  );
}
