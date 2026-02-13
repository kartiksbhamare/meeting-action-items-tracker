import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="page">
      <h1>Meeting Action Items Tracker</h1>
      <p className="subtitle">Paste a meeting transcript and extract action items automatically.</p>

      <section className="steps">
        <h2>How it works</h2>
        <ol>
          <li>
            <strong>Paste transcript</strong> — Go to the transcript page and paste your meeting notes.
          </li>
          <li>
            <strong>Extract</strong> — Click the extract button to get action items (task, owner, due date).
          </li>
          <li>
            <strong>Manage</strong> — Edit, add, delete, or mark items as done.
          </li>
        </ol>
      </section>

      <nav className="nav-links">
        <Link to="/transcript" className="btn primary">Paste transcript</Link>
        <Link to="/items" className="btn">View all items</Link>
        <Link to="/history" className="btn">Transcript history</Link>
        <Link to="/status" className="btn">Status</Link>
      </nav>
    </div>
  );
}
