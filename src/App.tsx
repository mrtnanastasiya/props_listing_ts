import React from 'react';
import Listing from './components/Listing/Listing.tsx';
import './components/Listing/Listing.css';
import data from './components/Listing/etsy.json';

const App: React.FC = () => {
  
  return (
    <div>
      <h1>Etsy Listings</h1>
      <Listing items={data} />
    </div>
  );
};

export default App;