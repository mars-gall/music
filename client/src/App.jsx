import React, { useState, useEffect } from 'react';
import './App.css';
import PlaylistPlayer from './components/PlaylistPlayer';

function App() {
  const [videoUrl, setVideoUrl] = useState('');
  const [playlist, setPlaylist] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [apiKey, setApiKey] = useState(localStorage.getItem('youtubeApiKey') || '');
  const [showApiKeyInput, setShowApiKeyInput] = useState(!apiKey);

  const extractVideoId = (url) => {
    const patterns = [
      /youtube\.com\/watch\?v=([a-zA-Z0-9_-]+)/,
      /youtu\.be\/([a-zA-Z0-9_-]+)/,
      /youtube\.com\/embed\/([a-zA-Z0-9_-]+)/,
      /^([a-zA-Z0-9_-]+)$/,
    ];

    for (const pattern of patterns) {
      const match = url.match(pattern);
      if (match) return match[1];
    }
    return null;
  };

  const fetchVideoInfo = async (videoId) => {
    if (!apiKey) {
      setError('YouTube API key required. Please set it in settings.');
      setShowApiKeyInput(true);
      return null;
    }

    try {
      const response = await fetch(
        `https://www.googleapis.com/youtube/v3/videos?id=${videoId}&key=${apiKey}&part=snippet,contentDetails&fields=items(id,snippet(title,thumbnails),contentDetails(duration))`
      );

      if (!response.ok) {
        throw new Error('Failed to fetch video info');
      }

      const data = await response.json();

      if (!data.items || data.items.length === 0) {
        throw new Error('Video not found');
      }

      const item = data.items[0];
      const durationStr = item.contentDetails.duration;
      const duration = parseDuration(durationStr);

      return {
        id: item.id,
        title: item.snippet.title,
        duration,
        thumbnail: item.snippet.thumbnails.medium.url,
        url: `https://www.youtube.com/watch?v=${item.id}`,
      };
    } catch (err) {
      throw new Error(err.message || 'Failed to fetch video info');
    }
  };

  const parseDuration = (duration) => {
    const match = duration.match(/PT(\d+H)?(\d+M)?(\d+S)?/);
    let seconds = 0;
    if (match[1]) seconds += parseInt(match[1]) * 3600;
    if (match[2]) seconds += parseInt(match[2]) * 60;
    if (match[3]) seconds += parseInt(match[3]);
    return seconds;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const videoId = extractVideoId(videoUrl);
      if (!videoId) {
        setError('Invalid YouTube URL');
        setLoading(false);
        return;
      }

      const videoInfo = await fetchVideoInfo(videoId);
      if (videoInfo) {
        setPlaylist([...playlist, videoInfo]);
        setVideoUrl('');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSetApiKey = (key) => {
    setApiKey(key);
    localStorage.setItem('youtubeApiKey', key);
    setShowApiKeyInput(false);
    setError('');
  };

  const removeVideo = (index) => {
    setPlaylist(playlist.filter((_, i) => i !== index));
  };

  return (
    <div className="app">
      <header className="header">
        <div className="header-top">
          <h1>🎵 YouTube Playlist Player</h1>
          <button 
            className="settings-btn"
            onClick={() => setShowApiKeyInput(!showApiKeyInput)}
            title="API Key Settings"
          >
            ⚙️
          </button>
        </div>
        <p>Build and play YouTube music playlists in your browser</p>
      </header>

      {showApiKeyInput && (
        <div className="api-key-setup">
          <h3>Setup YouTube API Key</h3>
          <p>
            Get a free API key from{' '}
            <a href="https://console.cloud.google.com/" target="_blank" rel="noopener noreferrer">
              Google Cloud Console
            </a>
          </p>
          <ol>
            <li>Go to Google Cloud Console</li>
            <li>Create a new project</li>
            <li>Enable "YouTube Data API v3"</li>
            <li>Create an API key (credentials)</li>
            <li>Paste your API key below</li>
          </ol>
          <div className="api-key-input-group">
            <input
              type="password"
              placeholder="Paste your YouTube Data API key here"
              defaultValue={apiKey}
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  handleSetApiKey(e.target.value);
                }
              }}
            />
            <button
              onClick={(e) => {
                const input = e.target.previousElementSibling;
                if (input.value) {
                  handleSetApiKey(input.value);
                }
              }}
            >
              Save
            </button>
          </div>
        </div>
      )}

      <main className="main">
        <form onSubmit={handleSubmit} className="form">
          <input
            type="text"
            placeholder="Paste YouTube video URL here..."
            value={videoUrl}
            onChange={(e) => setVideoUrl(e.target.value)}
            className="input"
          />
          <button type="submit" disabled={loading || !apiKey} className="button">
            {loading ? 'Adding...' : 'Add to Playlist'}
          </button>
        </form>

        {error && <div className="error">{error}</div>}

        {playlist.length > 0 && <PlaylistPlayer playlist={playlist} onRemove={removeVideo} />}

        {playlist.length === 0 && !error && !showApiKeyInput && (
          <div className="empty-state">
            <p>Add YouTube videos to get started!</p>
            {!apiKey && <p className="note">Configure API key in settings (⚙️) first</p>}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;


