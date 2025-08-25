import React from 'react';
import './SongList.css';

const SongList = ({ songs }) => {
  return (
    <div className="song-list">
      {songs.map((song) => (
        <a
          key={song.id}
          href={song.url}
          target="_blank"
          rel="noopener noreferrer"
          className="song-item"
        >
          <img src={song.thumbnail} alt={song.name} />
          <div className="song-details">
            <p className="song-name">{song.name}</p>
            <p className="song-artist">{song.artist}</p>
          </div>
        </a>
      ))}
    </div>
  );
};

export default SongList;