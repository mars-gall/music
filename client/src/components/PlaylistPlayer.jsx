import React, { useState } from 'react';
import '../styles/PlaylistPlayer.css';
import YouTubePlayer from './YouTubePlayer';

function PlaylistPlayer({ playlist, onRemove }) {
  const [currentTrack, setCurrentTrack] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  if (playlist.length === 0) return null;

  const track = playlist[currentTrack];

  const handleNext = () => {
    if (currentTrack < playlist.length - 1) {
      setCurrentTrack(currentTrack + 1);
    }
  };

  const handlePrev = () => {
    if (currentTrack > 0) {
      setCurrentTrack(currentTrack - 1);
    }
  };

  const goToTrack = (index) => {
    setCurrentTrack(index);
    setIsPlaying(true);
  };

  const formatTime = (seconds) => {
    if (!seconds) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleRemove = (index) => {
    if (index < currentTrack) {
      setCurrentTrack(currentTrack - 1);
    } else if (index === currentTrack && currentTrack > 0) {
      setCurrentTrack(currentTrack - 1);
    } else if (index === currentTrack && playlist.length > 1) {
      setCurrentTrack(0);
    }
    onRemove(index);
  };

  return (
    <div className="player-container">
      <div className="player-card">
        <div className="playlist-header">
          <h2>Your Playlist</h2>
          <p>{playlist.length} videos</p>
        </div>

        {track && (
          <>
            <YouTubePlayer 
              videoId={track.id}
              isPlaying={isPlaying}
              onEnded={handleNext}
            />

            <div className="now-playing">
              {track.thumbnail && <img src={track.thumbnail} alt={track.title} />}
              <div className="track-info">
                <h3>{track.title}</h3>
                <p className="duration">{formatTime(track.duration)}</p>
              </div>
            </div>

            <div className="player-controls">
              <button onClick={handlePrev} disabled={currentTrack === 0}>
                ⏮ Previous
              </button>
              <button 
                onClick={() => setIsPlaying(!isPlaying)} 
                className="play-button"
              >
                {isPlaying ? '⏸ Pause' : '▶ Play'}
              </button>
              <button onClick={handleNext} disabled={currentTrack === playlist.length - 1}>
                Next ⏭
              </button>
            </div>

            <div className="track-counter">
              {currentTrack + 1} / {playlist.length}
            </div>
          </>
        )}

        <div className="playlist">
          <h4>Queue</h4>
          <div className="song-list">
            {playlist.map((video, index) => (
              <div
                key={video.id}
                className={`song-item ${index === currentTrack ? 'active' : ''}`}
              >
                <span className="song-number">{index + 1}</span>
                <div className="song-details" onClick={() => goToTrack(index)}>
                  <div className="song-name">{video.title}</div>
                  <div className="song-artist">YouTube Video</div>
                </div>
                <span className="song-duration">{formatTime(video.duration)}</span>
                <button
                  className="remove-btn"
                  onClick={() => handleRemove(index)}
                  title="Remove from playlist"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default PlaylistPlayer;


