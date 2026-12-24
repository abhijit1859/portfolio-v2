"use client";

import { useRef, useState, type PointerEvent } from "react";
import { Flower2, Sparkle, Volume2, VolumeX } from "lucide-react";

const dragTravelRatio = 0.8;

export function RailwayBanner() {
  const [playing, setPlaying] = useState(false);
  const [audioError, setAudioError] = useState(false);
  const hornRef = useRef<HTMLAudioElement>(null);
  const pressedEngine = useRef(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const [enchanted, setEnchanted] = useState(false);
  const [perch, setPerch] = useState<"left" | "right" | null>(null);

  const trainRef = useRef<HTMLSpanElement>(null);
  const drag = useRef<{ id: number; startX: number; left: number } | null>(null);
  const dragged = useRef(false);

  function positionTrain(left: number) {
    const train = trainRef.current;
    if (!train || !train.parentElement) return;
    const track = train.parentElement.getBoundingClientRect();
    const scene = train.closest("button")!.getBoundingClientRect();
    const width = train.getBoundingClientRect().width;
    const x = Math.max(scene.left, Math.min(scene.right - width, left)) - track.left;
    const animation = train.getAnimations()[0];
    if (animation?.effect) {
      // One lap runs from just outside the left edge to the right edge.
      const timing = animation.effect.getTiming();
      animation.currentTime = (x + width) / (track.width + width) * Number(timing.duration) + (timing.delay ?? 0);
    } else {
      train.style.left = `${100 * x / track.width}%`;
    }
  }

  function startDrag(event: PointerEvent<HTMLSpanElement>) {
    if (!event.isPrimary || event.button !== 0) return;
    const train = event.currentTarget;
    train.dataset.held = "true";
    drag.current = { id: event.pointerId, startX: event.clientX, left: train.getBoundingClientRect().left };
    train.setPointerCapture(event.pointerId);
  }

  function moveTrain(event: PointerEvent<HTMLSpanElement>) {
    const grip = drag.current;
    if (!grip || grip.id !== event.pointerId) return;
    const distance = event.clientX - grip.startX;
    if (!dragged.current && Math.abs(distance) < 3) return;
    dragged.current = true;
    positionTrain(grip.left + distance * dragTravelRatio);
  }

  function releaseTrain(event: PointerEvent<HTMLSpanElement>) {
    if (drag.current?.id !== event.pointerId) return;
    if (event.type === "pointerup") moveTrain(event);
    drag.current = null;
    delete event.currentTarget.dataset.held;
  }

  function steerPetals(event: PointerEvent<HTMLButtonElement>) {
    const scene = event.currentTarget;
    const bounds = scene.getBoundingClientRect();
    const offset = (event.clientX - bounds.left) / bounds.width - 0.5;
    scene.style.setProperty("--petal-drift", `${offset * 100}px`);
  }

  function honk() {
    const horn = hornRef.current;
    if (!horn) return;
    horn.volume = 0.45;
    horn.currentTime = 0;
    void horn.play().catch(() => {});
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
        aria-label="Sound the mountain train horn"
        onPointerMove={steerPetals}
        aria-keyshortcuts="H"
        aria-description="Tap the engine or press H to sound its horn."
        onPointerDownCapture={event => {
          dragged.current = false;
          pressedEngine.current = event.target instanceof Element && !!event.target.closest(".railway-engine");
        }}
        onPointerDown={steerPetals}
        onPointerLeave={event => event.currentTarget.style.removeProperty("--petal-drift")}
        onKeyDown={event => {
          if (event.key.toLowerCase() === "h" && !event.ctrlKey && !event.metaKey && !event.altKey) {
            if (!event.repeat) honk();
            return;
          }
          if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
          event.preventDefault();
          const train = trainRef.current;
          if (train) positionTrain(train.getBoundingClientRect().left + (event.key === "ArrowLeft" ? -20 : 20));
        }}
        title="Tap the engine or press H to honk. Drag the train or use the arrow keys to move it."
        onClick={event => {
          if (event.detail === 0 || (pressedEngine.current && !dragged.current)) honk();
          pressedEngine.current = false;
          dragged.current = false;
        }}
      >
        <span className="railway-panorama" aria-hidden="true">
          <span className="railway-night">
            <svg className="railway-blossom-glow" viewBox="0 0 600 153" preserveAspectRatio="none">
              <defs>
                <filter id="railway-blossom-light" colorInterpolationFilters="sRGB">
                  {/* The petals have a warmer red channel than the surrounding sky. */}
                  <feColorMatrix type="matrix" values="0 0.65 0 0 0.48
                    0 0.8 0 0 0.16
                    0 0.45 0 0 0.65
                    7 -7 0 0 -0.24" />
                </filter>
              </defs>
              <image href="/railway/lake.png" width="600" height="153" filter="url(#railway-blossom-light)" />
            </svg>
          </span>
          <span className="railway-train" ref={trainRef}
          onPointerDown={startDrag} onPointerMove={moveTrain} onPointerUp={releaseTrain}
          onLostPointerCapture={releaseTrain} onPointerCancel={releaseTrain}>
          <span className="railway-coaches" />
          <span className="railway-engine">
            <span className="engine-cab" /><span className="engine-boiler" />
            <span className="engine-smoke"><i /><i /><i /><i /><i /></span>
            <span className="engine-stack" /><span className="engine-wheels" />
          </span>
        </span></span>
        <span className="railway-petals" aria-hidden="true">
          <i /><i /><i /><i /><i />
        </span>
      </button>
      <button type="button" className="railway-charm" aria-label="Cast the sky meadow spell"
        title="A little sky magic" aria-pressed={enchanted}
        onClick={() => setEnchanted(value => !value)}>
        <Sparkle size={15} fill="currentColor" aria-hidden="true" />
      </button>
      {enchanted && <span className="sky-meadow" aria-hidden="true">
        {[12, 21, 34, 48, 63, 72, 84].map((left, i) => (
          <span key={left} style={{ left: left + "%", animationDelay: i * 65 + "ms" }}>
            <Flower2 className="meadow-flower" size={13} />
            <Sparkle className="meadow-star" size={10} />
          </span>
        ))}
      </span>}
      <span className="visually-hidden" role="status">
        {enchanted && "Sky meadow spell cast. Blue flowers by day, starlight by night."}
        {perch === "left" && " The warbler brought back a blue flower."}
      </span>
      <button type="button" className="railway-bird" title="Send the warbler across the bridge"
        aria-label="Send the warbler across the bridge" data-perch={perch}
        onClick={() => setPerch(value => value === "right" ? "left" : "right")}>
        <span />
        {perch === "left" && <Flower2 className="warbler-gift" size={11} aria-hidden="true" />}
      </button>
      <audio ref={hornRef} src="/sounds/train-horn.mp3" preload="none" />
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
