import React from 'react';
import './FavoritesAndHistory.css';

const FavoritesAndHistory = ({ favoriteMoods, favoritePlaylists, history, onSelectMood }) => {
  return (
    <div className="favorites-history-container">
      <section className="favorites-section">
        <h3>Favorite Moods</h3>
        {favoriteMoods.length === 0 ? (
          <p>No favorite moods yet.</p>
        ) : (
          <ul>
            {favoriteMoods.map((mood, index) => (
              <li key={index} onClick={() => onSelectMood(mood)} aria-label={`Select ${mood} mood`}>
                {mood}
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="favorites-section">
        <h3>Favorite Playlists</h3>
        {favoritePlaylists.length === 0 ? (
          <p>No favorite playlists yet.</p>
        ) : (
          <ul>
            {favoritePlaylists.map((playlist, index) => (
              <li key={index} aria-label={`Select ${playlist.mood} playlist`}>
                <strong>{playlist.mood}</strong>: {playlist.songs.join(', ')}
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="history-section glass-effect">
        <h3>Recently Played</h3>
        {history.length === 0 ? (
          <p>No history yet.</p>
        ) : (
          <ul>
            {history.map((entry, index) => (
              <li key={index}>
                {entry.type === 'mood' ? `Mood: ${entry.value}` : `Song: ${entry.value}`}
                <span className="history-timestamp"> ({new Date(entry.timestamp).toLocaleTimeString()})</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
};

export default FavoritesAndHistory;
