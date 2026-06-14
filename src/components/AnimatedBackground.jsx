import React from 'react';
import './AnimatedBackground.css';

export const AnimatedBackground = () => {
  return (
    <>
      {/* Drift/Blob orbs */}
      <div className="ab-root">
        <div className="ab-orb ab-orb-1"></div>
        <div className="ab-orb ab-orb-2"></div>
        <div className="ab-orb ab-orb-3"></div>
        <div className="ab-orb ab-orb-4"></div>
      </div>
      
      {/* Noise overlay */}
      <div className="ab-noise"></div>
    </>
  );
};
