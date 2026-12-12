import Health from './Health.jsx';
import Profile from './Profile.jsx';

export default function App() {
  if (window.location.pathname === '/health') return <Health />;
  if (window.location.pathname === '/') return <Profile />;
  return (
    <main className="health">
      <h1>Not found</h1>
      <a href="/">Return to profile</a>
    </main>
  );
}
