import { useState } from 'react';
import './Doll.css';

const Doll = ({ onClick }) => {
  const [isShaking, setIsShaking] = useState(false);

  const handleClick = () => {
    setIsShaking(true);
    // Trigger the lamp toggle
    onClick();
    // Reset shake animation after it completes
    setTimeout(() => {
      setIsShaking(false);
    }, 500);
  };

  return (
    <div 
      className={`doll-container ${isShaking ? 'shake' : ''}`}
      onClick={handleClick}
    >
      <svg
        className="doll-svg"
        viewBox="0 0 100 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Body */}
        <ellipse
          cx="50"
          cy="85"
          rx="20"
          ry="25"
          fill="#FFD93D"
          stroke="#E6C32A"
          strokeWidth="2"
        />
        
        {/* Dress */}
        <path
          d="M30 85 Q30 95 50 95 Q70 95 70 85 L70 110 Q70 115 50 115 Q30 115 30 110 Z"
          fill="#FF6B9D"
          stroke="#E55A8A"
          strokeWidth="2"
        />
        
        {/* Head */}
        <circle
          cx="50"
          cy="30"
          r="22"
          fill="#FFE5B4"
          stroke="#F0D5A0"
          strokeWidth="2"
        />
        
        {/* Hair */}
        <path
          d="M28 25 Q28 15 35 12 Q45 10 50 12 Q55 10 65 12 Q72 15 72 25 Q72 20 68 18 Q60 15 50 18 Q40 15 32 18 Q28 20 28 25 Z"
          fill="#8B4513"
        />
        
        {/* Left Eye */}
        <ellipse
          cx="42"
          cy="28"
          rx="3"
          ry="4"
          fill="#000"
        />
        
        {/* Right Eye */}
        <ellipse
          cx="58"
          cy="28"
          rx="3"
          ry="4"
          fill="#000"
        />
        
        {/* Smile */}
        <path
          d="M42 38 Q50 42 58 38"
          stroke="#000"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />
        
        {/* Blush - Left */}
        <ellipse
          cx="36"
          cy="35"
          rx="4"
          ry="3"
          fill="#FFB6C1"
          opacity="0.6"
        />
        
        {/* Blush - Right */}
        <ellipse
          cx="64"
          cy="35"
          rx="4"
          ry="3"
          fill="#FFB6C1"
          opacity="0.6"
        />
        
        {/* Bow on head */}
        <path
          d="M50 15 Q45 18 45 22 Q45 20 50 20 Q55 20 55 22 Q55 18 50 15 Z"
          fill="#FF1493"
        />
        <circle
          cx="50"
          cy="20"
          r="3"
          fill="#FF1493"
        />
        
        {/* Left Arm */}
        <ellipse
          cx="25"
          cy="75"
          rx="6"
          ry="15"
          fill="#FFE5B4"
          stroke="#F0D5A0"
          strokeWidth="1.5"
          transform="rotate(-20 25 75)"
        />
        
        {/* Right Arm */}
        <ellipse
          cx="75"
          cy="75"
          rx="6"
          ry="15"
          fill="#FFE5B4"
          stroke="#F0D5A0"
          strokeWidth="1.5"
          transform="rotate(20 75 75)"
        />
      </svg>
    </div>
  );
};

export default Doll;

