
import React, { useState } from 'react';
import YouTube from 'react-youtube';
import './AudioPlayer.css';

const AudioPlayer = ({ song }) => {
  const [player, setPlayer] = useState(null);
  const [playerState, setPlayerState] = useState(null);

  const onReady = (event) => {
    setPlayer(event.target);
  };

  const onStateChange = (event) => {
    setPlayerState(event.data);
  };

  const handlePlayPause = () => {
    if (player) {
      const currentState = player.getPlayerState();
      if (currentState === YouTube.PlayerState.PLAYING) {
        player.pauseVideo();
      } else {
        player.playVideo();
      }
    }
  };

  if (!song) {
    return null;
  }

  const opts = {
    height: '150',
    width: '200',
    playerVars: {
      autoplay: 1,
    },
  };

  const isPlaying = playerState === YouTube.PlayerState.PLAYING;

  return (
    <div className="audio-player">
      <div className="thumbnail">
        <img src={song.thumbnail} alt={song.name} />
      </div>
      <div className="player-controls">
        <YouTube videoId={song.id} opts={opts} onReady={onReady} onStateChange={onStateChange} />
        <button onClick={handlePlayPause} disabled={!player}>{isPlaying ? 'Pause' : 'Play'}</button>
      </div>
    </div>
  );
};

export default AudioPlayer;
