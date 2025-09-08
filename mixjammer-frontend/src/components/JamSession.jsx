import React, { useEffect, useState } from 'react';

function JamSession() {
    const [sessions, setSessions] = useState([]);

    useEffect(() => {
        fetch('/api/sessions')
            .then(res => res.json())
            .then(data => setSessions(data))
            .catch(err => console.error('Error fetching sessions:', err));
    }, []);

    return (
        <div>
            <h2>Jam Sessions</h2>
            {sessions.length === 0 ? (
                <p>No sessions yet. Start playing with your band now!</p>
            ) : (
                <ul>
                    {sessions.map((session, idx) => (
                        <li key={idx}>{session.name} - {session.genre}</li>
                    ))}
                </ul>
            )}
        </div>
    );
}

export default JamSession;
