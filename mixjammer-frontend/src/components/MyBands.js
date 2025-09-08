import React, { useEffect, useState } from 'react';

function MyBands() {
  const [bands, setBands] = useState([]);

  useEffect(() => {
    fetch('/api/bands')  // Uses proxy from package.json
      .then(res => res.json())
      .then(data => setBands(data))
      .catch(err => console.error('Error fetching bands:', err));
  }, []);

  return (
    <div className='MyBands'>
      <h2>My Bands</h2>
      <ul>
        {bands.map((band, index) => (
          <li key={index}>{band.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default MyBands;
