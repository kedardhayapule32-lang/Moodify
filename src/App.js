import React, { useState, useEffect } from 'react';
import { supabase } from './supabaseClient';
import Auth from './components/Auth';
import SignUp from './components/SignUp';
import Profile from './components/Profile';
import axios from 'axios';
import MoodSelector from './components/MoodSelector';
import SongList from './components/SongList';
import FaceDetection from './components/FaceDetection';
import SentimentAnalysis from './components/SentimentAnalysis';
import FavoritesAndHistory from './components/FavoritesAndHistory';
import ConfettiEffect from './components/ConfettiEffect';
import EmojiPopper from './components/EmojiPopper';
import AudioPlayer from './components/AudioPlayer';
import './App.css';

const App = () => {
  const [songs, setSongs] = useState([]);
  const [mood, setMood] = useState('');
  const [detectionMethod, setDetectionMethod] = useState('manual');
  const [favoriteMoods, setFavoriteMoods] = useState([]);
  const [favoritePlaylists, setFavoritePlaylists] = useState([]);
  const [history, setHistory] = useState([]);
  const [selectedLanguage, setSelectedLanguage] = useState('');
  const [poppingEmoji, setPoppingEmoji] = useState('');
  const [currentSong, setCurrentSong] = useState(null);
  const [session, setSession] = useState(null)
  const [page, setPage] = useState('login');
  const [currentView, setCurrentView] = useState('home');

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
    })

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
    })

    return () => subscription.unsubscribe()
  }, [])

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

  const YOUTUBE_API_KEY = process.env.REACT_APP_YOUTUBE_API_KEY;

  const getYouTubeSongs = async (mood, selectedLanguage) => {
    console.log('getYouTubeSongs called with mood:', mood, 'and language:', selectedLanguage);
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
      case 'Surprise':
        searchQuery = 'surprising songs';
        break;
      case 'Neutral':
        searchQuery = 'neutral background music';
        break;
      case 'Disgust':
        searchQuery = 'heavy metal music';
        break;
      case 'Fearful':
        searchQuery = 'spooky horror music';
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

      console.log('YouTube API response:', response);
      console.log(`YouTube API response received. Number of items: ${response.data.items.length}`);

      const youtubeSongs = response.data.items.map(item => ({
        id: item.id.videoId,
        name: item.snippet.title,
        artist: item.snippet.channelTitle,
        thumbnail: item.snippet.thumbnails.high.url,
        url: `https://www.youtube.com/watch?v=${item.id.videoId}`,
      }));
      console.log('Parsed youtubeSongs:', youtubeSongs);
      return youtubeSongs;
    } catch (error) {
      console.error('Error fetching songs from YouTube:', error);
      return [];
    }
  };

  const handleSelectMood = async (selectedMood) => {
    setMood(selectedMood);
    setPoppingEmoji(getEmojiForMood(selectedMood));
    const youtubeSongs = await getYouTubeSongs(selectedMood, selectedLanguage);
    setSongs(youtubeSongs);
    console.log('Songs state updated:', youtubeSongs);
    addToHistory({ type: 'mood', value: selectedMood, timestamp: new Date().toISOString() });
  };

  const getEmojiForMood = (mood) => {
    switch (mood) {
      case 'Happy':
        return '😄';
      case 'Sad':
        return '😢';
      case 'Energetic':
        return '⚡️';
      case 'Calm':
        return '😌';
      case 'Surprise':
        return '😮';
      case 'Neutral':
        return '🙂';
      case 'Disgust':
        return '🤢';
      case 'Fearful':
        return '😱';
      default:
        return '';
    }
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
      case 'Surprise':
        return 'mood-surprise';
      case 'Neutral':
        return 'mood-neutral';
      case 'Disgust':
        return 'mood-disgust';
      case 'Fearful':
        return 'mood-fearful';
      default:
        return '';
    }
  };

  const handleGuestLogin = () => {
    setSession({ user: { id: 'guest' } });
  };

  return (
    <div className="container" style={{ padding: '50px 0 100px 0' }}>
      {!session ? (
        <div>
          {page === 'login' ? (
            <Auth setPage={setPage} handleGuestLogin={handleGuestLogin} />
          ) : (
            <SignUp setPage={setPage} />
          )}

        </div>
      ) : currentView === 'profile' ? (
        <Profile session={session} onBack={() => setCurrentView('home')} />
      ) : (
        <div className={`App ${getMoodClassName(mood)}`}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 20px', marginBottom: '20px' }}>
            <button 
              className="button block" 
              onClick={() => setCurrentView('profile')}
              style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white', padding: '0.75rem 1.5rem', borderRadius: '12px', border: 'none', cursor: 'pointer', fontWeight: '600' }}
            >
              👤 Profile
            </button>
            <button className="button block" onClick={() => supabase.auth.signOut()}>
              Sign Out
            </button>
          </div>
          <EmojiPopper emoji={poppingEmoji} />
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

            {currentSong && <AudioPlayer song={currentSong} />}

            <div className="playlist-section glass-effect">
              {mood && (
                <div className="playlist-actions">
                  <h2>{mood} Playlist</h2>
                  <button onClick={() => addToFavorites('playlist', { mood: mood, songs: songs.map(s => s.name) })} aria-label="Add current playlist to favorites">Add Playlist to Favorites</button>
                  <button onClick={() => addToFavorites('mood', mood)} aria-label="Add current mood to favorites">Add Mood to Favorites</button>
                </div>
              )}
              <SongList songs={songs} onPlaySong={handlePlaySong} />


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
      )}
    </div>
  );
};

export default App;
