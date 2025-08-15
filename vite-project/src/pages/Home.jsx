import React from 'react';
import { Header, HeroMap } from '../components';

function Home() {
  return (
    <div className="min-h-screen w-full flex flex-col bg-red-950">
      {/* Header at the top */}
      <Header />

      {/* Hero map below header */}
      <HeroMap />
    </div>
  );
}

export default Home;
