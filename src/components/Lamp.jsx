import { useEffect, useState } from 'react';
import './Lamp.css';

const Lamp = ({ isOn, onToggle, showForm }) => {
  const [hue, setHue] = useState(320);
  const [eyePosition, setEyePosition] = useState(0); // -1 (left), 0 (center), 1 (right)

  useEffect(() => {
    // Set initial state
    document.documentElement.style.setProperty('--on', isOn ? '1' : '0');
    document.documentElement.style.setProperty('--shade-hue', hue.toString());
    
    const glowColor = `hsl(${hue}, 40%, 45%)`;
    const glowColorDark = `hsl(${hue}, 40%, 35%)`;
    document.documentElement.style.setProperty('--glow-color', glowColor);
    document.documentElement.style.setProperty('--glow-color-dark', glowColorDark);
  }, [isOn, hue]);

  useEffect(() => {
    // If form should be shown, trigger animation
    if (showForm && !isOn) {
      // Small delay to trigger animation
      const timer = setTimeout(() => {
        onToggle();
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [showForm]); // eslint-disable-line react-hooks/exhaustive-deps

  // Handle hue change when lamp toggles
  useEffect(() => {
    if (isOn) {
      const newHue = Math.floor(Math.random() * 360);
      setHue(newHue);
    }
  }, [isOn]);

  // Animate eyes moving side to side when lamp is on
  useEffect(() => {
    if (!isOn) {
      setEyePosition(0); // Reset to center when off
      return;
    }

    // Create a sequence: center -> right -> center -> left -> center (repeat)
    const positions = [0, 1, 0, -1, 0];
    let currentIndex = 0;
    let intervalId = null;

    const moveEyes = () => {
      setEyePosition(positions[currentIndex]);
      currentIndex = (currentIndex + 1) % positions.length;
    };

    // Initial delay before starting
    const initialTimer = setTimeout(() => {
      moveEyes();
      
      // Then continue with interval
      intervalId = setInterval(() => {
        moveEyes();
      }, 2000); // Change position every 2 seconds
    }, 1500);

    return () => {
      clearTimeout(initialTimer);
      if (intervalId) {
        clearInterval(intervalId);
      }
    };
  }, [isOn]);

  return (
    <svg
      className="lamp-svg"
      viewBox="0 0 333 484"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ height: '40vmin', display: 'block', overflow: 'visible' }}
    >
      <g className="lamp__shade shade">
        <ellipse
          className="shade__opening"
          cx="165"
          cy="220"
          rx="130"
          ry="20"
        />
        <ellipse
          className="shade__opening-shade"
          cx="165"
          cy="220"
          rx="130"
          ry="20"
          fill="url(#opening-shade)"
        />
      </g>
      <g className="lamp__base base">
        <path
          className="base__side"
          d="M165 464c44.183 0 80-8.954 80-20v-14h-22.869c-14.519-3.703-34.752-6-57.131-6-22.379 0-42.612 2.297-57.131 6H85v14c0 11.046 35.817 20 80 20z"
        />
        <path
          d="M165 464c44.183 0 80-8.954 80-20v-14h-22.869c-14.519-3.703-34.752-6-57.131-6-22.379 0-42.612 2.297-57.131 6H85v14c0 11.046 35.817 20 80 20z"
          fill="url(#side-shading)"
        />
        <ellipse
          className="base__top"
          cx="165"
          cy="430"
          rx="80"
          ry="20"
        />
        <ellipse
          cx="165"
          cy="430"
          rx="80"
          ry="20"
          fill="url(#base-shading)"
        />
      </g>
      <g className="lamp__post post">
        <path
          className="post__body"
          d="M180 142h-30v286c0 3.866 6.716 7 15 7 8.284 0 15-3.134 15-7V142z"
        />
        <path
          d="M180 142h-30v286c0 3.866 6.716 7 15 7 8.284 0 15-3.134 15-7V142z"
          fill="url(#post-shading)"
        />
      </g>
      <path
        className="lamp__light"
        style={{ opacity: isOn ? 1 : 0, transition: 'opacity 0.3s' }}
        d="M290.5 193H39L0 463.5c0 11.046 75.478 20 165.5 20s167-11.954 167-23l-42-267.5z"
        fill="url(#light)"
      />
      <g className="lamp__top top">
        <path
          className="top__body"
          fillRule="evenodd"
          clipRule="evenodd"
          d="M164.859 0c55.229 0 100 8.954 100 20l29.859 199.06C291.529 208.451 234.609 200 164.859 200S38.189 208.451 35 219.06L64.859 20c0-11.046 44.772-20 100-20z"
        />
        <path
          className="top__shading"
          fillRule="evenodd"
          clipRule="evenodd"
          d="M164.859 0c55.229 0 100 8.954 100 20l29.859 199.06C291.529 208.451 234.609 200 164.859 200S38.189 208.451 35 219.06L64.859 20c0-11.046 44.772-20 100-20z"
          fill="url(#top-shading)"
        />
      </g>
      <g className="lamp__face face">
        <g className="lamp__mouth" style={{ opacity: isOn ? 1 : 0, transition: 'opacity 0.3s' }}>
          <path
            d="M165 178c19.882 0 36-16.118 36-36h-72c0 19.882 16.118 36 36 36z"
            fill="#141414"
          />
          <clipPath id="mouth" x="129" y="142" width="72" height="36">
            <path
              d="M165 178c19.882 0 36-16.118 36-36h-72c0 19.882 16.118 36 36 36z"
              fill="#141414"
            />
          </clipPath>
          <g clipPath="url(#mouth)">
            <circle
              className="lamp__tongue"
              cx="179.4"
              cy="172.6"
              r="18"
            />
          </g>
        </g>
        <g className="lamp__eyes">
          {/* Left Eye */}
          <g className="lamp__eye-left">
            {isOn ? (
              <>
                {/* White eye background */}
                <ellipse
                  cx="102"
                  cy="135"
                  rx="8"
                  ry="10"
                  fill="#ffffff"
                  stroke="#0a0a0a"
                  strokeWidth="2"
                />
                {/* Black pupil that moves within the eye */}
                <circle
                  cx={102 + (eyePosition * 3)}
                  cy="135"
                  r="4"
                  fill="#000"
                  className="eye-pupil"
                />
              </>
            ) : (
              // Closed eye (line) when off
              <line
                x1="94"
                y1="135"
                x2="110"
                y2="135"
                stroke="#0a0a0a"
                strokeWidth="3"
                strokeLinecap="round"
                className="eye-closed"
              />
            )}
          </g>

          {/* Right Eye */}
          <g className="lamp__eye-right">
            {isOn ? (
              <>
                {/* White eye background */}
                <ellipse
                  cx="228"
                  cy="135"
                  rx="8"
                  ry="10"
                  fill="#ffffff"
                  stroke="#0a0a0a"
                  strokeWidth="2"
                />
                {/* Black pupil that moves within the eye */}
                <circle
                  cx={228 + (eyePosition * 3)}
                  cy="135"
                  r="4"
                  fill="#000"
                  className="eye-pupil"
                />
              </>
            ) : (
              // Closed eye (line) when off
              <line
                x1="220"
                y1="135"
                x2="236"
                y2="135"
                stroke="#0a0a0a"
                strokeWidth="3"
                strokeLinecap="round"
                className="eye-closed"
              />
            )}
          </g>
        </g>

        {/* ZZZ Text when lamp is off */}
        {!isOn && (
          <g className="zzz-group">
            <text
              x="150"
              y="150"
              fontSize="20"
              fill="#aaa"
              fontFamily="Arial, sans-serif"
              fontWeight="bold"
              className="zzz-text zzz-1"
            >
              z
            </text>
            <text
              x="165"
              y="155"
              fontSize="22"
              fill="#999"
              fontFamily="Arial, sans-serif"
              fontWeight="bold"
              className="zzz-text zzz-2"
            >
              z
            </text>
            <text
              x="180"
              y="150"
              fontSize="20"
              fill="#aaa"
              fontFamily="Arial, sans-serif"
              fontWeight="bold"
              className="zzz-text zzz-3"
            >
              z
            </text>
          </g>
        )}
      </g>
      <defs>
        <linearGradient id="opening-shade" x1="35" y1="220" x2="295" y2="220" gradientUnits="userSpaceOnUse">
          <stop />
          <stop offset="1" stopColor="var(--shade)" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="base-shading" x1="85" y1="444" x2="245" y2="444" gradientUnits="userSpaceOnUse">
          <stop stopColor="var(--b-1)" />
          <stop offset="0.8" stopColor="var(--b-2)" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="side-shading" x1="119" y1="430" x2="245" y2="430" gradientUnits="userSpaceOnUse">
          <stop stopColor="var(--b-3)" />
          <stop offset="1" stopColor="var(--b-4)" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="post-shading" x1="150" y1="288" x2="180" y2="288" gradientUnits="userSpaceOnUse">
          <stop stopColor="var(--b-1)" />
          <stop offset="1" stopColor="var(--b-2)" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="light" x1="165.5" y1="218.5" x2="165.5" y2="483.5" gradientUnits="userSpaceOnUse">
          <stop stopColor="var(--l-1)" stopOpacity=".2" />
          <stop offset="1" stopColor="var(--l-2)" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="top-shading" x1="56" y1="110" x2="295" y2="110" gradientUnits="userSpaceOnUse">
          <stop stopColor="var(--t-1)" stopOpacity=".8" />
          <stop offset="1" stopColor="var(--t-2)" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* Hit area removed - replaced with Doll component */}
    </svg>
  );
};

export default Lamp;

