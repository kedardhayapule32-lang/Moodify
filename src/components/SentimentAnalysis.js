import React, { useState } from 'react';
import './SentimentAnalysis.css';

const SentimentAnalysis = ({ onMoodDetected }) => {
  const [text, setText] = useState('');

  const analyzeSentiment = () => {
    // This is a mock sentiment analysis. In a real application,
    // you would send this text to a sentiment analysis API.
    const lowerText = text.toLowerCase();
    let detectedMood = 'Calm'; // Default mood

    if (lowerText.includes('happy') || lowerText.includes('joy') || lowerText.includes('good')) {
      detectedMood = 'Happy';
    } else if (lowerText.includes('sad') || lowerText.includes('unhappy') || lowerText.includes('down')) {
      detectedMood = 'Sad';
    } else if (lowerText.includes('energetic') || lowerText.includes('excited') || lowerText.includes('pumped')) {
      detectedMood = 'Energetic';
    } else if (lowerText.includes('calm') || lowerText.includes('peaceful') || lowerText.includes('relaxed')) {
      detectedMood = 'Calm';
    }

    onMoodDetected(detectedMood);
  };

  return (
    <div className="sentiment-analysis-container glass-effect">
      <textarea
        placeholder="Enter text to detect mood..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      ></textarea>
      <button onClick={analyzeSentiment}>Detect Mood from Text</button>
    </div>
  );
};

export default SentimentAnalysis;
