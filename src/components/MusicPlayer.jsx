import { useEffect, useRef, useState } from "react";
const VIDEO_ID = "AGsjA1pXajk"; // The Rebel Path
export default function MusicPlayer() {
  const player = useRef(null);
  const ready = useRef(false);
  const started = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(40);
  const [hint, setHint] = useState(true);

  useEffect(() => {
    const create = () => {
      player.current = new window.YT.Player("yt-music", {
        videoId: VIDEO_ID, width: "200", height: "200",
        playerVars: { controls: 0, loop: 1, playlist: VIDEO_ID, playsinline: 1 },
        events: {
          onReady: (e) => { ready.current = true; e.target.setVolume(40); },
          onStateChange: (e) => { setPlaying(e.data === 1); if (e.data === 1) setHint(false); },
        },
      });
    };
    if (window.YT && window.YT.Player) create();
    else {
      const tag = document.createElement("script");
      tag.src = "https://www.youtube.com/iframe_api";
      document.body.appendChild(tag);
      window.onYouTubeIframeAPIReady = create;
    }
    // Los navegadores bloquean el sonido hasta que el usuario interactúa: arranca en el primer clic o tecla.
    const start = () => {
      if (started.current || !ready.current) return;
      started.current = true;
      player.current.playVideo();
    };
    window.addEventListener("pointerdown", start);
    window.addEventListener("keydown", start);
    return () => {
      window.removeEventListener("pointerdown", start);
      window.removeEventListener("keydown", start);
      if (player.current && player.current.destroy) player.current.destroy();
    };
  }, []);

  const toggle = () => {
    const p = player.current;
    if (!ready.current) return;
    started.current = true;
    playing ? p.pauseVideo() : p.playVideo();
  };
  const toggleMute = () => {
    const p = player.current;
    if (!ready.current) return;
    muted ? p.unMute() : p.mute();
    setMuted(!muted);
  };
  const changeVolume = (v) => {
    const p = player.current;
    setVolume(v);
    if (!ready.current) return;
    p.setVolume(v);
    if (v > 0 && muted) { p.unMute(); setMuted(false); }
  };

  return (
    <div className="music" onPointerDown={(e) => e.stopPropagation()}>
      <div className="yt"><div id="yt-music" /></div>
      <span className="note">♪ The Rebel Path</span>
      <button onClick={toggle} aria-label={playing ? "Pausar música" : "Reproducir música"}>{playing ? "⏸" : "▶"}</button>
      <button onClick={toggleMute} aria-label={muted ? "Activar sonido" : "Silenciar"}>{muted ? "🔇" : "🔊"}</button>
      <input type="range" min="0" max="100" value={muted ? 0 : volume} aria-label="Volumen"
        onChange={(e) => changeVolume(Number(e.target.value))} />
      {hint && <small>Haz clic en cualquier parte para activar la música</small>}
    </div>
  );
}
