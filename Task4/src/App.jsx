import React, { useState, useEffect, useRef } from 'react';
import { 
  Shuffle, SkipBack, Play, Pause, SkipForward, Repeat, RepeatOnce, 
  SpeakerHigh, SpeakerSlash, MagnifyingGlass, MusicNotes, 
  Fire, Moon, Barbell, Brain, Martini
} from '@phosphor-icons/react';
import './index.css';

const categories = [
  { id: 'chill', name: 'Chill Vibes', icon: Moon, color: '#3b82f6', bg: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=1000&auto=format&fit=crop' },
  { id: 'focus', name: 'Deep Focus', icon: Brain, color: '#8b5cf6', bg: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=1000&auto=format&fit=crop' },
  { id: 'party', name: 'Party Mix', icon: Martini, color: '#ec4899', bg: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=1000&auto=format&fit=crop' },
  { id: 'workout', name: 'Workout', icon: Barbell, color: '#ef4444', bg: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1000&auto=format&fit=crop' },
  { id: 'trending', name: 'Trending Now', icon: Fire, color: '#f59e0b', bg: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=1000&auto=format&fit=crop' }
];

const musicData = {
  chill: [
    { id: 1, title: "Midnight Synthesis", artist: "Neon Dreams", album: "Night Tales", cover: "https://image.qwenlm.ai/public_source/c32c589a-9803-4da3-bc3c-f23455aeb60f/1fe09a34e-7eee-45f5-96bf-fe1b741dfebe.png", duration: 372, src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
    { id: 2, title: "Ocean Drift", artist: "Silent Tides", album: "Water Elements", cover: "https://image.qwenlm.ai/public_source/c32c589a-9803-4da3-bc3c-f23455aeb60f/1d4d7b487-51d3-4cda-80b8-6fe92a451e8c.png", duration: 423, src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" },
    { id: 101, title: "Lunar Reflection", artist: "Moonchild", album: "Night Tales", cover: "https://image.qwenlm.ai/public_source/c32c589a-9803-4da3-bc3c-f23455aeb60f/1da447798-784d-46f0-92a4-5da59d0d4856.png", duration: 345, src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3" },
    { id: 102, title: "Soft Winds", artist: "Breeze", album: "Nature's Call", cover: "https://image.qwenlm.ai/public_source/c32c589a-9803-4da3-bc3c-f23455aeb60f/1e393bdbf-f4c1-4e1b-b353-f7a50ee4b8a8.png", duration: 290, src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3" },
    { id: 103, title: "Echoes of Silence", artist: "Silent Tides", album: "Water Elements", cover: "https://image.qwenlm.ai/public_source/c32c589a-9803-4da3-bc3c-f23455aeb60f/1647054dd-8a74-4442-a0db-5c0eff275f10.png", duration: 410, src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3" },
    { id: 104, title: "Distant Stars", artist: "Nebula", album: "Cosmos", cover: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=200&auto=format&fit=crop", duration: 330, src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3" }
  ],
  focus: [
    { id: 3, title: "Golden Horizon", artist: "Aurora Waves", album: "Morning Light", cover: "https://image.qwenlm.ai/public_source/c32c589a-9803-4da3-bc3c-f23455aeb60f/1da447798-784d-46f0-92a4-5da59d0d4856.png", duration: 252, src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3" },
    { id: 4, title: "Deep Thought", artist: "Mindspace", album: "Cognitive", cover: "https://image.qwenlm.ai/public_source/c32c589a-9803-4da3-bc3c-f23455aeb60f/1e393bdbf-f4c1-4e1b-b353-f7a50ee4b8a8.png", duration: 300, src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3" },
    { id: 201, title: "Clarity", artist: "Mindspace", album: "Cognitive", cover: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=200&auto=format&fit=crop", duration: 275, src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3" },
    { id: 202, title: "Flow State", artist: "Beta Waves", album: "Focus Sessions", cover: "https://image.qwenlm.ai/public_source/c32c589a-9803-4da3-bc3c-f23455aeb60f/1fe09a34e-7eee-45f5-96bf-fe1b741dfebe.png", duration: 420, src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3" },
    { id: 203, title: "Absolute Zen", artist: "Monk Mode", album: "Zenith", cover: "https://image.qwenlm.ai/public_source/c32c589a-9803-4da3-bc3c-f23455aeb60f/1647054dd-8a74-4442-a0db-5c0eff275f10.png", duration: 310, src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3" }
  ],
  party: [
    { id: 5, title: "Velvet Lounge", artist: "Smooth Jazz Co.", album: "Late Night", cover: "https://image.qwenlm.ai/public_source/c32c589a-9803-4da3-bc3c-f23455aeb60f/1647054dd-8a74-4442-a0db-5c0eff275f10.png", duration: 301, src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3" },
    { id: 6, title: "Electric Storm", artist: "Voltage", album: "High Energy", cover: "https://image.qwenlm.ai/public_source/c32c589a-9803-4da3-bc3c-f23455aeb60f/1fe09a34e-7eee-45f5-96bf-fe1b741dfebe.png", duration: 225, src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3" },
    { id: 301, title: "Bass Drop", artist: "DJ Rex", album: "Club Bangers", cover: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=200&auto=format&fit=crop", duration: 198, src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3" },
    { id: 302, title: "Neon Pulse", artist: "Voltage", album: "High Energy", cover: "https://image.qwenlm.ai/public_source/c32c589a-9803-4da3-bc3c-f23455aeb60f/1d4d7b487-51d3-4cda-80b8-6fe92a451e8c.png", duration: 215, src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3" },
    { id: 303, title: "Midnight Rave", artist: "DJ Rex", album: "Club Bangers", cover: "https://image.qwenlm.ai/public_source/c32c589a-9803-4da3-bc3c-f23455aeb60f/1da447798-784d-46f0-92a4-5da59d0d4856.png", duration: 280, src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-16.mp3" }
  ],
  workout: [
    { id: 7, title: "Adrenaline", artist: "Power House", album: "Pump Iron", cover: "https://image.qwenlm.ai/public_source/c32c589a-9803-4da3-bc3c-f23455aeb60f/1da447798-784d-46f0-92a4-5da59d0d4856.png", duration: 190, src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-17.mp3" },
    { id: 8, title: "Push It", artist: "Iron Core", album: "Beast Mode", cover: "https://image.qwenlm.ai/public_source/c32c589a-9803-4da3-bc3c-f23455aeb60f/1d4d7b487-51d3-4cda-80b8-6fe92a451e8c.png", duration: 245, src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
    { id: 401, title: "Iron Will", artist: "Power House", album: "Pump Iron", cover: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=200&auto=format&fit=crop", duration: 210, src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" },
    { id: 402, title: "Unstoppable", artist: "Iron Core", album: "Beast Mode", cover: "https://image.qwenlm.ai/public_source/c32c589a-9803-4da3-bc3c-f23455aeb60f/1e393bdbf-f4c1-4e1b-b353-f7a50ee4b8a8.png", duration: 230, src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3" },
    { id: 403, title: "Maximum Effort", artist: "Titan", album: "Olympus", cover: "https://image.qwenlm.ai/public_source/c32c589a-9803-4da3-bc3c-f23455aeb60f/1647054dd-8a74-4442-a0db-5c0eff275f10.png", duration: 265, src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3" }
  ],
  trending: [
    { id: 9, title: "Neon Nights", artist: "Synthwave", album: "Retrowave", cover: "https://image.qwenlm.ai/public_source/c32c589a-9803-4da3-bc3c-f23455aeb60f/1647054dd-8a74-4442-a0db-5c0eff275f10.png", duration: 260, src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3" },
    { id: 10, title: "Lullaby", artist: "Dreamscape", album: "Sleep Well", cover: "https://image.qwenlm.ai/public_source/c32c589a-9803-4da3-bc3c-f23455aeb60f/1e393bdbf-f4c1-4e1b-b353-f7a50ee4b8a8.png", duration: 375, src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3" },
    { id: 501, title: "Summer Heat", artist: "The Tropics", album: "Vacation", cover: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=200&auto=format&fit=crop", duration: 205, src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3" },
    { id: 502, title: "City Lights", artist: "Urban Echo", album: "Downtown", cover: "https://image.qwenlm.ai/public_source/c32c589a-9803-4da3-bc3c-f23455aeb60f/1da447798-784d-46f0-92a4-5da59d0d4856.png", duration: 290, src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3" },
    { id: 503, title: "Running Up", artist: "Chart Toppers", album: "Hits 2026", cover: "https://image.qwenlm.ai/public_source/c32c589a-9803-4da3-bc3c-f23455aeb60f/1fe09a34e-7eee-45f5-96bf-fe1b741dfebe.png", duration: 215, src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3" }
  ]
};

export default function App() {
  const [activeCategory, setActiveCategory] = useState('chill');
  const [currentPlaylist, setCurrentPlaylist] = useState(musicData.chill);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isShuffle, setIsShuffle] = useState(false);
  const [repeatMode, setRepeatMode] = useState(0); // 0: none, 1: all, 2: one
  const [volume, setVolume] = useState(0.8);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const audioRef = useRef(new Audio());
  const progressRef = useRef(null);
  const volumeRef = useRef(null);

  const currentSong = currentPlaylist[currentIndex];
  const activeCatObj = categories.find(c => c.id === activeCategory);

  // Switch category
  const handleCategorySwitch = (catId) => {
    setActiveCategory(catId);
    setCurrentPlaylist(musicData[catId]);
    setCurrentIndex(0);
    setIsPlaying(false);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  };

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  // Load song when currentIndex or currentPlaylist changes
  useEffect(() => {
    if (audioRef.current && currentSong) {
      const wasPlaying = isPlaying;
      audioRef.current.src = currentSong.src;
      audioRef.current.load();
      if (wasPlaying) {
        audioRef.current.play().catch(() => {});
      }
    }
  }, [currentIndex, currentPlaylist]);

  const togglePlay = () => {
    if (!audioRef.current || !currentSong) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(() => {});
    }
    setIsPlaying(!isPlaying);
  };

  const playSong = (index) => {
    setCurrentIndex(index);
    if (!isPlaying) {
      setIsPlaying(true);
      setTimeout(() => audioRef.current?.play().catch(() => {}), 100);
    }
  };

  const playNext = () => {
    if (currentPlaylist.length === 0) return;
    let nextIndex;
    if (isShuffle) {
      nextIndex = Math.floor(Math.random() * currentPlaylist.length);
    } else {
      nextIndex = (currentIndex + 1) % currentPlaylist.length;
    }
    setCurrentIndex(nextIndex);
  };

  const playPrev = () => {
    if (currentPlaylist.length === 0) return;
    if (audioRef.current && audioRef.current.currentTime > 3) {
      audioRef.current.currentTime = 0;
      return;
    }
    let prevIndex = isShuffle ? Math.floor(Math.random() * currentPlaylist.length) : (currentIndex - 1 + currentPlaylist.length) % currentPlaylist.length;
    setCurrentIndex(prevIndex);
  };

  const handleEnded = () => {
    if (repeatMode === 2) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(() => {});
    } else if (repeatMode === 1) {
      playNext();
    } else {
      if (currentIndex === currentPlaylist.length - 1 && !isShuffle) {
        setIsPlaying(false);
      } else {
        playNext();
      }
    }
  };

  const formatTime = (seconds) => {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSeek = (e) => {
    if (!progressRef.current || !audioRef.current?.duration) return;
    const rect = progressRef.current.getBoundingClientRect();
    let pos = (e.clientX - rect.left) / rect.width;
    pos = Math.max(0, Math.min(1, pos));
    audioRef.current.currentTime = pos * audioRef.current.duration;
  };

  const handleVolumeChange = (e) => {
    if (!volumeRef.current) return;
    const rect = volumeRef.current.getBoundingClientRect();
    let vol = (e.clientX - rect.left) / rect.width;
    vol = Math.max(0, Math.min(1, vol));
    setVolume(vol);
  };

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.code === 'Space') { e.preventDefault(); togglePlay(); }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  });

  return (
    <>
      <div className="app-container">
        {/* Sidebar */}
        <div className="sidebar">
          <div className="logo-container">
            <MusicNotes weight="fill" /> Aura Music
          </div>
          
          <div className="nav-section" style={{ marginTop: '24px' }}>
            <div className="nav-label">Temperaments</div>
            {categories.map(cat => (
              <div 
                key={cat.id} 
                className={`nav-item ${activeCategory === cat.id ? 'active' : ''}`}
                onClick={() => handleCategorySwitch(cat.id)}
              >
                <cat.icon weight={activeCategory === cat.id ? "fill" : "regular"} size={20} />
                {cat.name}
              </div>
            ))}
          </div>
        </div>

        {/* Main Content */}
        <div className="main-content">
          <div className="header">
            <div className="search-bar">
              <MagnifyingGlass size={20} color="var(--text-muted)" />
              <input type="text" placeholder="Search for artists, songs, or podcasts" />
            </div>
          </div>

          <div className="mood-banner">
            <img className="mood-banner-bg" src={activeCatObj.bg} alt={activeCatObj.name} />
            <div className="mood-banner-content">
              <div className="mood-banner-subtitle">Playlist</div>
              <div className="mood-banner-title">{activeCatObj.name}</div>
              <button className="play-all-btn" onClick={() => playSong(0)}>
                <Play weight="fill" size={20} /> Play All
              </button>
            </div>
          </div>

          <div className="song-list-header">
            <div>#</div>
            <div>Title</div>
            <div>Album</div>
            <div style={{ textAlign: 'right' }}>Time</div>
          </div>

          <div className="song-list">
            {currentPlaylist.map((song, idx) => (
              <div 
                key={song.id} 
                className={`song-row ${currentSong?.id === song.id ? 'active' : ''}`}
                onDoubleClick={() => playSong(idx)}
                onClick={() => playSong(idx)}
              >
                <div className="song-idx">
                  {currentSong?.id === song.id && isPlaying ? (
                    <div className="eq-bars">
                      <div className="eq-bar"></div>
                      <div className="eq-bar"></div>
                      <div className="eq-bar"></div>
                    </div>
                  ) : (
                    idx + 1
                  )}
                </div>
                <div className="song-info">
                  <img className="song-cover" src={song.cover} alt={song.title} />
                  <div className="song-title-group">
                    <div className="song-title">{song.title}</div>
                    <div className="song-artist">{song.artist}</div>
                  </div>
                </div>
                <div className="song-album">{song.album}</div>
                <div className="song-duration">{formatTime(song.duration)}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Player */}
      <div className="bottom-player">
        <div className="player-now-playing">
          <img className="player-cover" src={currentSong?.cover || 'https://via.placeholder.com/56'} alt="" />
          <div className="song-title-group">
            <div className="song-title" style={{ color: '#fff' }}>{currentSong?.title || 'No song selected'}</div>
            <div className="song-artist">{currentSong?.artist || 'Unknown'}</div>
          </div>
        </div>

        <div className="player-controls-container">
          <div className="player-controls">
            <button className={`player-btn ${isShuffle ? 'active' : ''}`} onClick={() => setIsShuffle(!isShuffle)}>
              <Shuffle size={20} weight={isShuffle ? "bold" : "regular"} />
            </button>
            <button className="player-btn" onClick={playPrev}>
              <SkipBack size={24} weight="fill" />
            </button>
            <button className="player-btn play-circle-btn" onClick={togglePlay}>
              {isPlaying ? <Pause size={20} weight="fill" /> : <Play size={20} weight="fill" />}
            </button>
            <button className="player-btn" onClick={playNext}>
              <SkipForward size={24} weight="fill" />
            </button>
            <button className={`player-btn ${repeatMode > 0 ? 'active' : ''}`} onClick={() => setRepeatMode((repeatMode + 1) % 3)}>
              {repeatMode === 2 ? <RepeatOnce size={20} weight="bold" /> : <Repeat size={20} weight={repeatMode === 1 ? "bold" : "regular"} />}
            </button>
          </div>
          
          <div className="playback-bar">
            <div className="time-text">{formatTime(currentTime)}</div>
            <div 
              className="progress-container" 
              ref={progressRef}
              onMouseDown={(e) => {
                handleSeek(e);
                const onMouseMove = (ev) => handleSeek(ev);
                const onMouseUp = () => {
                  document.removeEventListener('mousemove', onMouseMove);
                  document.removeEventListener('mouseup', onMouseUp);
                };
                document.addEventListener('mousemove', onMouseMove);
                document.addEventListener('mouseup', onMouseUp);
              }}
            >
              <div 
                className="progress-fill" 
                style={{ width: `${duration ? (currentTime / duration) * 100 : 0}%` }}
              >
                <div className="progress-thumb"></div>
              </div>
            </div>
            <div className="time-text">{formatTime(duration)}</div>
          </div>
        </div>

        <div className="player-volume">
          <button className="player-btn" onClick={() => setVolume(volume > 0 ? 0 : 0.8)}>
            {volume === 0 ? <SpeakerSlash size={20} /> : <SpeakerHigh size={20} />}
          </button>
          <div 
            className="volume-container" 
            ref={volumeRef}
            onMouseDown={(e) => {
              handleVolumeChange(e);
              const onMouseMove = (ev) => handleVolumeChange(ev);
              const onMouseUp = () => {
                document.removeEventListener('mousemove', onMouseMove);
                document.removeEventListener('mouseup', onMouseUp);
              };
              document.addEventListener('mousemove', onMouseMove);
              document.addEventListener('mouseup', onMouseUp);
            }}
          >
            <div className="volume-fill" style={{ width: `${volume * 100}%` }}></div>
          </div>
        </div>
      </div>

      <audio
        ref={audioRef}
        onTimeUpdate={() => setCurrentTime(audioRef.current.currentTime)}
        onLoadedMetadata={() => setDuration(audioRef.current.duration)}
        onEnded={handleEnded}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />
    </>
  );
}
