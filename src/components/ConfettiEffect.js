import React from 'react';
import './ConfettiEffect.css';

const ConfettiEffect = () => {
  return (
    <div className="confetti-container">
      {[...Array(50)].map((_, i) => (
        <div
          key={i}
          className="confetti"
          style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 2}s`,
            backgroundColor: `hsl(${Math.random() * 360}, 100%, 75%)`,
          }}
        ></div>
      ))}
    </div>
  );
};

export default ConfettiEffect;
