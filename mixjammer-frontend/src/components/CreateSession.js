import React, { useState } from 'react';

function CreateSession({ onNewSession }) {
  const [name, setName] = useState('');
  const [instruments, setInstruments] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const sessionData = {
      name,
      instruments: instruments.split(',').map(instr => instr.trim())
    };

    fetch('/api/sessions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(sessionData)
    })
      .then(res => res.json())
      .then(data => {
        onNewSession(data);
        setName('');
        setInstruments('');
      })
      .catch(err => console.error('Error creating session:', err));
  };

  return (
    <form onSubmit={handleSubmit} className="create-session">
      <h3>Create New Jam Session</h3>
      <input
        type="text"
        placeholder="Session Name"
        value={name}
        onChange={e => setName(e.target.value)}
        required
      />
      <input
        type="text"
        placeholder="Instruments (comma separated)"
        value={instruments}
        onChange={e => setInstruments(e.target.value)}
        required
      />
      <button type="submit">Create Session</button>
    </form>
  );
}

export default CreateSession;
