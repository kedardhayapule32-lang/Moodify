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

  if (!song) {
    return <div className="player-placeholder">Select a song to play</div>;
  }

  const opts = {
    height: '390',
    width: '640',
    playerVars: {
      autoplay: 1,
    },
  };

  return (
    <div className="player-container">
      <YouTube videoId={song.id.videoId} opts={opts} onReady={onReady} onStateChange={onStateChange} />
      <div className="player-controls">
        <button onClick={onPrev} disabled={!playlist.length}>Prev</button>
        <button onClick={() => player.playVideo()}>Play</button>
        <button onClick={() => player.pauseVideo()}>Pause</button>
        <button onClick={onNext} disabled={!playlist.length}>Next</button>
        <div className="volume-control">
          <label>Volume:</label>
          <input type="range" min="0" max="100" value={volume} onChange={handleVolumeChange} />
        </div>
      </div>
      <div className="now-playing">
        <h3>Now Playing</h3>
        <p>{song.snippet.title}</p>
      </div>
    </div>
  );
};

export default Player;
