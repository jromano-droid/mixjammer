import React, { useState } from 'react';
import axios from 'axios';

export default function UploadTrack() {
  const [file, setFile] = useState(null);
  const [bandName, setBandName] = useState('');

  const handleUpload = async () => {
    if (!file || !bandName) return alert('File and Band Name required!');
    const formData = new FormData();
    formData.append('file', file);
    formData.append('bandName', bandName);

    try {
      const res = await axios.post('/upload-track', formData);
      alert('Upload success!');
      console.log(res.data);
    } catch (err) {
      console.error(err);
      alert('Upload failed');
    }
  };

  return (
    <div>
      <h2>Upload Track</h2>
      <input type='text' placeholder='Band Name' value={bandName} onChange={e => setBandName(e.target.value)} />
      <input type='file' onChange={e => setFile(e.target.files[0])} />
      <button onClick={handleUpload}>Upload</button>
    </div>
  );
}
