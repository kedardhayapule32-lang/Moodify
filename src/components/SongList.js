import React, { useState } from 'react';
import SongModal from './SongModal';
import './SongList.css';

const SongList = ({ songs, onPlaySong }) => {
  const [selectedSong, setSelectedSong] = useState(null);
  const [view, setView] = useState('list');

  const handleSongClick = (song) => {
    setSelectedSong(song);
  };

  const handleCloseModal = () => {
    setSelectedSong(null);
  };

  const handlePlayHere = () => {
    onPlaySong(selectedSong);
    setSelectedSong(null);
  };

  const handlePlayOnYouTube = () => {
    const youtubeUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(selectedSong.name + ' ' + selectedSong.artist)}`;
    window.open(youtubeUrl, '_blank');
    setSelectedSong(null);
  };

  const toggleView = () => {
    setView(view === 'list' ? 'grid' : 'list');
  };

  return (
    <>
      <div className="view-toggle">
        <button onClick={toggleView}>Toggle View</button>
      </div>
      <div className={`song-list ${view}`}>
        {songs.map((song) => (
          <div
            key={song.id}
            className="song-item"
            onClick={() => handleSongClick(song)}
          >
            <img src={song.thumbnail} alt={song.name} />
            <div className="song-details">
              <p className="song-name"><marquee>{song.name}</marquee></p>
              <p className="song-artist">{song.artist}</p>
            </div>
          </div>
        ))}
      </div>
      <SongModal
        song={selectedSong}
        onClose={handleCloseModal}
        onPlayHere={handlePlayHere}
        onPlayOnYouTube={handlePlayOnYouTube}
      />
    </>
  );
};

export default SongList;