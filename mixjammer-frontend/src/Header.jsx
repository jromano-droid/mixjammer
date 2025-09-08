import React from 'react';
import { Link } from 'react-router-dom';

function Header() {
  return (
    <header>
      <nav>
        <Link to='/'>Home</Link> | 
        <Link to='/my-bands'>My Bands</Link> | 
        <Link to='/jam-session'>Jam Session</Link>
      </nav>
    </header>
  );
}

export default Header;
