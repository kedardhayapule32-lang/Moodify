import React, { useState, useEffect } from 'react';
import axios from 'axios';
import MoodSelector from './components/MoodSelector';
import SongList from './components/SongList';
import FaceDetection from './components/FaceDetection';
import SentimentAnalysis from './components/SentimentAnalysis';
import FavoritesAndHistory from './components/FavoritesAndHistory';
import Player from './components/Player';
import ConfettiEffect from './components/ConfettiEffect';
import './App.css';

const App = () => {
  const [songs, setSongs] = useState([]);
  const [mood, setMood] = useState('');
  const [detectionMethod, setDetectionMethod] = useState('manual');
  const [favoriteMoods, setFavoriteMoods] = useState([]);
  const [favoritePlaylists, setFavoritePlaylists] = useState([]);
  const [history, setHistory] = useState([]);
  const [selectedLanguage, setSelectedLanguage] = useState('');
  const [currentSong, setCurrentSong] = useState(null);

  useEffect(() => {
    const storedFavoriteMoods = localStorage.getItem('favoriteMoods');
    if (storedFavoriteMoods) {
      setFavoriteMoods(JSON.parse(storedFavoriteMoods));
    }
    const storedFavoritePlaylists = localStorage.getItem('favoritePlaylists');
    if (storedFavoritePlaylists) {
      setFavoritePlaylists(JSON.parse(storedFavoritePlaylists));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('favoriteMoods', JSON.stringify(favoriteMoods));
  }, [favoriteMoods]);

  useEffect(() => {
    localStorage.setItem('favoritePlaylists', JSON.stringify(favoritePlaylists));
  }, [favoritePlaylists]);

  const handleLanguageChange = (event) => {
    setSelectedLanguage(event.target.value);
  };

  const handlePlaySong = (song) => {
    setCurrentSong(song);
    addToHistory({ type: 'song', value: song.name, timestamp: new Date().toISOString() });
  };

  const handleNextSong = () => {
    if (!currentSong) return;
    const currentIndex = songs.findIndex(song => song.id === currentSong.id);
    const nextIndex = (currentIndex + 1) % songs.length;
    setCurrentSong(songs[nextIndex]);
  };

  const handlePrevSong = () => {
    if (!currentSong) return;
    const currentIndex = songs.findIndex(song => song.id === currentSong.id);
    const prevIndex = (currentIndex - 1 + songs.length) % songs.length;
    setCurrentSong(songs[prevIndex]);
  };

  const YOUTUBE_API_KEY = process.env.REACT_APP_YOUTUBE_API_KEY;

  const getYouTubeSongs = async (mood, selectedLanguage) => {
    if (!YOUTUBE_API_KEY) {
      alert('YouTube API key is not configured. Please set the REACT_APP_YOUTUBE_API_KEY environment variable.');
      return [];
    }
    let searchQuery = '';
    switch (mood) {
      case 'Happy':
        searchQuery = 'happy songs for mood';
        break;
      case 'Sad':
        searchQuery = 'sad songs for mood';
        break;
      case 'Energetic':
        searchQuery = 'energetic songs for mood';
        break;
      case 'Calm':
        searchQuery = 'calm songs for mood';
        break;
      default:
        searchQuery = 'popular songs';
    }

    if (selectedLanguage) {
      searchQuery += ` in ${selectedLanguage}`;
    }

    console.log(`Searching YouTube with query: "${searchQuery}"`);

    try {
      const response = await axios.get('https://www.googleapis.com/youtube/v3/search', {
        params: {
          part: 'snippet',
          q: searchQuery,
          type: 'video',
          maxResults: 10,
          key: YOUTUBE_API_KEY,
        },
      });

      console.log(`YouTube API response received. Number of items: ${response.data.items.length}`);

      const youtubeSongs = response.data.items.map(item => ({
        id: item.id.videoId,
        name: item.snippet.title,
        artist: item.snippet.channelTitle,
        thumbnail: item.snippet.thumbnails.high.url,
        url: `https://www.youtube.com/watch?v=${item.id.videoId}`,
      }));
      return youtubeSongs;
    } catch (error) {
      console.error('Error fetching songs from YouTube:', error);
      return [];
    }
  };

  const handleSelectMood = async (selectedMood) => {
    setMood(selectedMood);
    const youtubeSongs = await getYouTubeSongs(selectedMood, selectedLanguage);
    setSongs(youtubeSongs);
    addToHistory({ type: 'mood', value: selectedMood, timestamp: new Date().toISOString() });
  };

  const addToFavorites = (type, item) => {
    if (type === 'mood') {
      if (!favoriteMoods.includes(item)) {
        setFavoriteMoods([...favoriteMoods, item]);
      }
    } else if (type === 'playlist') {
      const playlistToSave = { mood: mood, songs: songs.slice(0, 3).map(s => s.name) };
      if (!favoritePlaylists.some(p => p.mood === playlistToSave.mood)) {
        setFavoritePlaylists([...favoritePlaylists, playlistToSave]);
      }
    }
  };

  const addToHistory = (entry) => {
    setHistory((prevHistory) => {
      const newHistory = [entry, ...prevHistory];
      return newHistory.slice(0, 10);
    });
  };

  const getMoodClassName = (selectedMood) => {
    switch (selectedMood) {
      case 'Happy':
        return 'mood-happy';
      case 'Sad':
        return 'mood-sad';
      case 'Energetic':
        return 'mood-energetic';
      case 'Calm':
        return 'mood-calm';
      default:
        return '';
    }
  };

  return (
    <div className={`App ${getMoodClassName(mood)}`}>
      {mood === 'Happy' && <ConfettiEffect />}
      <header className="App-header glass-effect">
        <h1>Moodsong</h1>
        <p>Select your mood or let us detect it!</p>
      </header>

      <main className="App-main">
        <div className="controls glass-effect">
          <div className="detection-method-toggle">
            <button onClick={() => setDetectionMethod('manual')} className={detectionMethod === 'manual' ? 'active' : ''} aria-label="Manual Mood Selection">Manual</button>
            <button onClick={() => setDetectionMethod('face')} className={detectionMethod === 'face' ? 'active' : ''} aria-label="Face Detection">Face Detection</button>
            <button onClick={() => setDetectionMethod('text')} className={detectionMethod === 'text' ? 'active' : ''} aria-label="Text Analysis">Text Analysis</button>
          </div>

          <div className="language-selector">
            <label htmlFor="language-select">Select Language:</label>
            <select id="language-select" value={selectedLanguage} onChange={handleLanguageChange}>
              <option value="">Any Language</option>
              <option value="english">English</option>
              <option value="hindi">Hindi</option>
              <option value="punjabi">Punjabi</option>
              <option value="tamil">Tamil</option>
              <option value="telugu">Telugu</option>
              <option value="kannada">Kannada</option>
              <option value="malayalam">Malayalam</option>
              {/* Add more languages as needed */}
            </select>
          </div>
        </div>

        <div className="content glass-effect">
          {detectionMethod === 'manual' && (
            <MoodSelector onSelectMood={handleSelectMood} />
          )}
          {detectionMethod === 'face' && (
            <div className="face-detection-frame">
              <FaceDetection onMoodDetected={handleSelectMood} />
            </div>
          )}
          {detectionMethod === 'text' && (
            <SentimentAnalysis onMoodDetected={handleSelectMood} />
          )}
        </div>

        <div className="playlist-section glass-effect">
          {mood && (
            <div className="playlist-actions">
              <h2>{mood} Playlist</h2>
              <button onClick={() => addToFavorites('playlist', { mood: mood, songs: songs.map(s => s.name) })} aria-label="Add current playlist to favorites">Add Playlist to Favorites</button>
              <button onClick={() => addToFavorites('mood', mood)} aria-label="Add current mood to favorites">Add Mood to Favorites</button>
            </div>
          )}
          <SongList songs={songs} onPlaySong={handlePlaySong} />

          {currentSong && (
            <Player
              song={currentSong}
              playlist={songs}
              onNext={handleNextSong}
              onPrev={handlePrevSong}
            />
          )}
        </div>

        <div className="favorites-history-section glass-effect">
          <FavoritesAndHistory
            favoriteMoods={favoriteMoods}
            favoritePlaylists={favoritePlaylists}
            history={history}
            onSelectMood={handleSelectMood}
          />
        </div>
      </main>
    </div>
  );
};

export default App;
