import React from 'react';
import './MoodSelector.css';

const MoodSelector = ({ onSelectMood }) => {
  const moods = ['Happy', 'Sad', 'Energetic', 'Calm'];

  return (
    <div className="mood-selector">
      {moods.map((mood) => (
        <button key={mood} onClick={() => onSelectMood(mood)}>
          {mood}
        </button>
      ))}
    </div>
  );
};

export default MoodSelector;
