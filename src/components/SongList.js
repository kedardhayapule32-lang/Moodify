import React from 'react';
import './SongList.css';

const SongList = ({ songs, onPlaySong }) => {
  return (
    <div className="song-list">
      {songs.map((song) => (
        <div
          key={song.id}
          className="song-item"
          onClick={() => onPlaySong(song)}
        >
          <img src={song.thumbnail} alt={song.name} />
          <div className="song-details">
            <p className="song-name">{song.name}</p>
            <p className="song-artist">{song.artist}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SongList;