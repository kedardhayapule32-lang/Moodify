
import React from 'react';
import './SongModal.css';

const SongModal = ({ song, onClose, onPlayHere, onPlayOnYouTube }) => {
  if (!song) {
    return null;
  }

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>{song.name}</h2>
        <p>{song.artist}</p>
        <div className="modal-actions">
          <button onClick={onPlayHere}>Play here</button>
          <button onClick={onPlayOnYouTube}>Play on YouTube</button>
        </div>
        <button className="close-button" onClick={onClose}>Close</button>
      </div>
    </div>
  );
};

export default SongModal;
