import React, { useState } from "react";

export default function UploadTrack() {
  const [file, setFile] = useState(null);
  const [bandName, setBandName] = useState("");
  const [audioUrl, setAudioUrl] = useState("");

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file || !bandName) return alert("Select file and enter band name.");

    const formData = new FormData();
    formData.append("file", file);
    formData.append("bandName", bandName);

    try {
      // ✅ Proxy version (no localhost:3000 needed)
      const res = await fetch("/upload-track", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (res.ok) {
        setAudioUrl(data.fileUrl);
        alert("Upload successful!");
      } else {
        alert("Upload failed: " + data.message);
      }
    } catch (err) {
      console.error(err);
      alert("Upload error");
    }
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Band Name"
        value={bandName}
        onChange={(e) => setBandName(e.target.value)}
      />
      <input type="file" onChange={handleFileChange} />
      <button onClick={handleUpload}>Upload Track</button>

      {audioUrl && (
        <div>
          <h3>Preview:</h3>
          <audio controls src={audioUrl} />
        </div>
      )}
    </div>
  );
}
