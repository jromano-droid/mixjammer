import React, { useEffect, useState } from 'react';
import CreateSession from './CreateSession';
import './Sessions.css';

function Sessions() {
  const [sessions, setSessions] = useState([]);

  useEffect(() => {
    fetch('/api/sessions')
      .then(res => res.json())
      .then(data => setSessions(data))
      .catch(err => console.error('Error fetching sessions:', err));
  }, []);

  const addSession = (newSession) => {
    setSessions([...sessions, newSession]);
  };

  return (
    <div className="sessions">
      <CreateSession onNewSession={addSession} />
      {sessions.length === 0 ? (
        <p>No sessions yet. Start playing with your band now!</p>
      ) : (
        <ul>
          {sessions.map(session => (
            <li key={session.id}>
              {session.name} - Instruments: {session.instruments.join(', ')}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Sessions;
