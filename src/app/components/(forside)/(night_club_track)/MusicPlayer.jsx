"use client";
import {useState, useRef, useEffect} from "react";
import Title from "@/app/components/(alle_sider)/Title";
import {
  FaPlay,
  FaPause,
  FaVolumeUp,
  FaBackward,
  FaForward,
  FaRandom,
  FaVolumeMute,
} from "react-icons/fa";

import AlbumScroll from "@/app/components/(forside)/(night_club_track)/AlbumScroll";

const MusicPlayer = () => {
  const audioRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);

  const [volume, setVolume] = useState(1);

  const tracks = [
    {
      name: "Euphoria",
      image: "/assets/content-img/track1.jpg",
      audio: "/assets/media/euphoria.mp3",
    },
    {
      name: "Black Box Funk",
      image: "/assets/content-img/track2.jpg",
      audio: "/assets/media/black-box-funky.mp3",
    },
    {
      name: "Fashion red tape",
      image: "/assets/content-img/track_thumb.jpg",
      audio: "/assets/media/fashion-red-tape.mp3",
    },
    {
      name: "Neon Dreams",
      image: "/assets/content-img/track5.jpg",
      audio: "/assets/media/euphoria.mp3",
    },
    {
      name: "Midnight",
      image: "/assets/content-img/thumb1.jpg",
      audio: "/assets/media/black-box-funky.mp3",
    },
  ];

  const [currentTrack, setCurrentTrack] = useState(tracks[0]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => {
    audioRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };
  const handleVolumeChange = (e) => {
    const newVolume = e.target.value;
    audioRef.current.volume = newVolume;
    setVolume(newVolume);
  };
  const handleSeek = (e) => {
    const newTime = e.target.value;
    audioRef.current.currentTime = newTime;
    setCurrentTime(newTime);
  };

  const nextTrack = () => {
    const currentIndex = tracks.findIndex((t) => t.name === currentTrack.name);
    const next = (currentIndex + 1) % tracks.length;
    setCurrentTrack(tracks[next]);
  };
  const prevTrack = () => {
    const currentIndex = tracks.findIndex((t) => t.name === currentTrack.name);
    const prev = (currentIndex - 1 + tracks.length) % tracks.length;
    setCurrentTrack(tracks[prev]);
  };
  const shuffleTrack = () => {
    const randomIndex = Math.floor(Math.random() * tracks.length);
    setCurrentTrack(tracks[randomIndex]);
  };

  useEffect(() => {
    if (isPlaying) {
      audioRef.current.play();
    }
  }, [currentTrack]);

  return (
    <section className="py-(--big-block-space)">
      <Title overskrift="Night Club Track" />

      <div className="flex flex-col track:flex-row bg-(--subtle)">
        <img
          src={currentTrack.image}
          alt={currentTrack.name}
          className="aspect-square object-cover w-full md:w-65"
        />
        <div className="p-4 flex flex-col md:flex-row w-full">
          <audio
            ref={audioRef}
            src={currentTrack.audio}
            onTimeUpdate={(e) => {
              setCurrentTime(e.target.currentTime);
              setDuration(e.target.duration);
            }}
            onLoadedMetadata={(e) => {
              setDuration(e.target.duration);
            }}
            onEnded={() => setIsPlaying(false)}
          />
          <div className="flex-1 flex flex-col gap-4">
            <h2 className="text-(--accent1) font-bold uppercase">
              {currentTrack.name}
            </h2>
            <input
              tabIndex={0}
              type="range"
              min="0"
              max={duration}
              value={currentTime}
              onChange={handleSeek}
              aria-label={`Seek in ${currentTrack.name}`}
              className=" cursor-pointer focus w-full accent-(--accent1)"
            />
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              <p>
                {formatTime(currentTime)} / {formatTime(duration)}
              </p>
              <div className="flex gap-4">
                <button
                  tabIndex={0}
                  onClick={prevTrack}
                  aria-label="Previous track"
                  className="focus"
                >
                  <FaBackward className="cursor-pointer size-8 track:size-4 md:size-6" />
                </button>
                <button
                  tabIndex={0}
                  onClick={togglePlay}
                  aria-label={isPlaying ? "Pause" : "Play"}
                  className="cursor-pointer focus rounded-full border border-(--accent1) p-4 "
                >
                  {isPlaying ? (
                    <FaPause className="cursor-pointer size-8 track:size-4  md:size-6" />
                  ) : (
                    <FaPlay className="cursor-pointer size-8 track:size-4  md:size-6" />
                  )}
                </button>
                <button
                  tabIndex={0}
                  onClick={nextTrack}
                  aria-label="Next track"
                  className="cursor-pointer focus"
                >
                  <FaForward className="cursor-pointer size-8 track:size-4  md:size-6" />
                </button>
                <button
                  tabIndex={0}
                  onClick={shuffleTrack}
                  aria-label="Choose a random track"
                  className="cursor-pointer focus"
                >
                  <FaRandom className="cursor-pointer size-8 track:size-4  md:size-6" />
                </button>
              </div>
              <div className="focus flex items-center gap-2">
                <button
                  aria-label={isMuted ? "Unmute" : "Mute"}
                  onClick={toggleMute}
                  className="focus cursor-pointer"
                >
                  {isMuted ? (
                    <FaVolumeMute className="cursor-pointer size-8 track:size-4 md:size-6" />
                  ) : (
                    <FaVolumeUp className="cursor-pointer size-8 track:size-4 md:size-6" />
                  )}
                </button>

                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={volume}
                  onChange={handleVolumeChange}
                  aria-label="Volume"
                  className="w-20 accent-(--accent1)"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <AlbumScroll
        tracks={tracks}
        currentTrack={currentTrack}
        setCurrentTrack={setCurrentTrack}
      />
    </section>
  );
};

export default MusicPlayer;
