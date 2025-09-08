import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/logo.png';

function Header() {
  return (
    <header style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
      <img src={logo} alt='MixJammer Logo' width={150} />
      <nav>
        <Link to='/'>Home</Link> | <Link to='/jamsession'>Jam Session</Link> | <Link to='/mybands'>My Bands</Link>
      </nav>
    </header>
  );
}

export default Header;
