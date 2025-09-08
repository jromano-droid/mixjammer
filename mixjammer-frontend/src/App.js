import React, { useState } from "react";
import "./App.css";
import Sidebar from "./components/Sidebar";

function App() {
  const [sessions, setSessions] = useState([]);
  const [name, setName] = useState("");
  const [instruments, setInstruments] = useState("");

  const fetchSessions = async () => {
    try {
      const response = await fetch("/api/sessions");
      const data = await response.json();
      setSessions(data);
    } catch (error) {
      console.error("Error fetching sessions:", error);
    }
  };

  const createSession = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("/api/sessions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, instruments }),
      });
      const newSession = await response.json();
      setSessions([...sessions, newSession]);
      setName("");
      setInstruments("");
    } catch (error) {
      console.error("Error creating session:", error);
    }
  };

  return (
    <div className="App">
      <Sidebar />
      <h1>Jam Sessions</h1>

      <button onClick={fetchSessions}>Fetch Sessions</button>

      <form onSubmit={createSession} style={{ marginTop: "20px" }}>
        <input
          type="text"
          placeholder="Session Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Instruments"
          value={instruments}
          onChange={(e) => setInstruments(e.target.value)}
          required
        />
        <button type="submit">Create Session</button>
      </form>

      {sessions.length === 0 ? (
        <p>No sessions yet. Start playing with your band now!</p>
      ) : (
        <ul>
          {sessions.map((session) => (
            <li key={session.id}>
              {session.name} - {session.instruments}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
