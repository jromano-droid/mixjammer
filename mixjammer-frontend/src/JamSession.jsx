import React, { useState } from 'react';

function JamSession() {
  const [file, setFile] = useState(null);
  const [bandName, setBandName] = useState('');
  const [message, setMessage] = useState('');

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file || !bandName) {
      setMessage('Please select a file and enter a band name.');
      return;
    }

    const formData = new FormData();
    formData.append('file', file);
    formData.append('bandName', bandName);

    try {
      const res = await fetch('/upload-track', { // proxy in package.json handles localhost
        method: 'POST',
        body: formData
      });

      if (!res.ok) throw new Error('Upload failed');

      setMessage('Track uploaded successfully!');
      setFile(null);
      setBandName('');
    } catch (err) {
      console.error(err);
      setMessage('Error uploading track.');
    }
  };

  return (
    <div className='JamSession'>
      <h2>Jam Session</h2>
      <form onSubmit={handleSubmit}>
        <input type='file' onChange={handleFileChange} />
        <input
          type='text'
          value={bandName}
          placeholder='Band Name'
          onChange={(e) => setBandName(e.target.value)}
        />
        <button type='submit'>Upload Track</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
}

export default JamSession;
