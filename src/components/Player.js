import React, { useState, useEffect } from 'react';
import YouTube from 'react-youtube';
import './Player.css';

const Player = ({ song, playlist, onNext, onPrev }) => {
  const [player, setPlayer] = useState(null);
  const [volume, setVolume] = useState(100);

  const onReady = (event) => {
    setPlayer(event.target);
  };

  const onStateChange = (event) => {
    if (event.data === YouTube.PlayerState.ENDED) {
      onNext();
    }
  };

  const onError = (error) => {
    console.error('YouTube Player Error:', error);
  };

  const handleVolumeChange = (e) => {
    const newVolume = e.target.value;
    setVolume(newVolume);
    if (player) {
      player.setVolume(newVolume);
    }
  };

  useEffect(() => {
    if (player) {
      player.setVolume(volume);
    }
  }, [player, volume]);

  if (!song || !song.id) {
    return <div className="player-placeholder">Select a song to play</div>;
  }

  const opts = {
    height: '390',
    width: '640',
    playerVars: {
      autoplay: 1,
      origin: window.location.origin,
    },
  };

  return (
    <div className="player-container glass-effect">
      <YouTube videoId={song.id} opts={opts} onReady={onReady} onStateChange={onStateChange} onError={onError} />
      <div className="player-controls">
        <button onClick={onPrev} disabled={!playlist.length}>Prev</button>
        <button onClick={() => player && player.playVideo()}>Play</button>
        <button onClick={() => player && player.pauseVideo()}>Pause</button>
        <button onClick={onNext} disabled={!playlist.length}>Next</button>
        <div className="volume-control">
          <label>Volume:</label>
          <input type="range" min="0" max="100" value={volume} onChange={handleVolumeChange} />
        </div>
      </div>
      <div className="now-playing">
        <h3>Now Playing</h3>
        <p>{song.name}</p>
      </div>
    </div>
  );
};

export default Player;
