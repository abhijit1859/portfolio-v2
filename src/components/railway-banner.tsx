"use client";

import { useRef, useState, type PointerEvent } from "react";
import { Volume2, VolumeX } from "lucide-react";

export function RailwayBanner() {
  const [paused, setPaused] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [audioError, setAudioError] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const [perch, setPerch] = useState<"left" | "right" | null>(null);

  function steerPetals(event: PointerEvent<HTMLButtonElement>) {
    const scene = event.currentTarget;
    const bounds = scene.getBoundingClientRect();
    const offset = (event.clientX - bounds.left) / bounds.width - 0.5;
    scene.style.setProperty("--petal-drift", `${offset * 100}px`);
  }

  async function toggleAmbience() {
    const player = audioRef.current;
    if (!player) return;
    if (!player.paused) {
      player.pause();
      return;
    }
    setAudioError(false);
    try {
      await player.play();
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError")) setAudioError(true);
    }
  }

  return (
    <div className="railway-wrap">
      <button
        type="button"
        className="railway"
        aria-label={paused ? "Resume the pixel-art mountain train" : "Pause the pixel-art mountain train"}
        data-paused={paused}
        onPointerMove={steerPetals}
        onPointerDown={steerPetals}
        onPointerLeave={event => event.currentTarget.style.removeProperty("--petal-drift")}
        onClick={() => setPaused(value => !value)}
      >
        <span className="railway-panorama" aria-hidden="true"><span className="railway-train" /></span>
        <span className="railway-petals" aria-hidden="true">
          <i /><i /><i /><i /><i />
        </span>
      </button>
      <button type="button" className="railway-bird" title="Send the warbler across the bridge"
        aria-label="Send the warbler across the bridge" data-perch={perch}
        onClick={() => setPerch(value => value === "right" ? "left" : "right")}>
        <span />
      </button>
      <audio ref={audioRef} src="/railway/spring-morning.mp3" preload="none" loop
        onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)}
        onError={() => { setPlaying(false); setAudioError(true); }} />
      <button type="button" className="railway-sound" aria-label="Spring morning ambience" aria-pressed={playing}
        title={playing ? "Turn birdsong off" : "Turn birdsong on"} onClick={toggleAmbience}>
        {playing ? <Volume2 size={15} /> : <VolumeX size={15} />}
      </button>
      {playing && <small className="railway-credit">
        <a href="https://freesound.org/people/warukunai/sounds/524526/">Yokohama birdsong · warukunai</a>
      </small>}
      {audioError && <span className="railway-sound-error" role="status">Birdsong couldn’t play. Tap sound to retry.</span>}
    </div>
  );
}
