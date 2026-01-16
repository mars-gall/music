import React, { useEffect, useRef } from 'react';

function YouTubePlayer({ videoId, isPlaying, onEnded }) {
  const playerRef = useRef(null);
  const playerInstanceRef = useRef(null);

  useEffect(() => {
    // Load YouTube IFrame API
    if (!window.YT) {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      const firstScriptTag = document.getElementsByTagName('script')[0];
      firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);

      window.onYouTubeIframeAPIReady = () => {
        initPlayer();
      };
    } else {
      initPlayer();
    }

    const initPlayer = () => {
      if (playerRef.current && !playerInstanceRef.current) {
        playerInstanceRef.current = new window.YT.Player(playerRef.current, {
          height: '100%',
          width: '100%',
          videoId: videoId,
          events: {
            onReady: onPlayerReady,
            onStateChange: onPlayerStateChange,
          },
          playerVars: {
            controls: 1,
            modestbranding: 1,
          },
        });
      } else if (playerInstanceRef.current) {
        playerInstanceRef.current.loadVideoById(videoId);
      }
    };

    const onPlayerReady = (event) => {
      if (isPlaying) {
        event.target.playVideo();
      }
    };

    const onPlayerStateChange = (event) => {
      if (event.data === window.YT.PlayerState.ENDED) {
        onEnded();
      }
    };

    return () => {
      // Cleanup if needed
    };
  }, [videoId, onEnded]);

  useEffect(() => {
    if (playerInstanceRef.current) {
      if (isPlaying) {
        playerInstanceRef.current.playVideo();
      } else {
        playerInstanceRef.current.pauseVideo();
      }
    }
  }, [isPlaying]);

  return (
    <div className="youtube-player-container">
      <div ref={playerRef} className="youtube-player"></div>
    </div>
  );
}

export default YouTubePlayer;
