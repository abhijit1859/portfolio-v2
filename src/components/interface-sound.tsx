"use client";

import { useEffect, useRef, useState } from "react";
import { Bell, BellOff } from "lucide-react";

const preference = "portfolio-interface-sound";

export function InterfaceSound() {
  const [enabled, setEnabled] = useState(false);
  const audio = useRef<HTMLAudioElement | null>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  function playTap(rate: number) {
    const player = audio.current ??= new Audio("/sounds/wood-tap.wav");
    player.volume = 0.65;
    player.preservesPitch = false;
    player.playbackRate = rate;
    player.currentTime = 0;
    void player.play().catch(() => {});
  }

  useEffect(() => {
    try { setEnabled(localStorage.getItem(preference) === "on"); } catch { /* Storage may be unavailable. */ }
    return () => { audio.current?.pause(); audio.current = null; };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    function onClick(event: MouseEvent) {
      if (!(event.target instanceof Element)) return;
      const control = event.target.closest("a[href], button:enabled, summary");
      if (!control || control === toggle.current || control.matches(".railway")) return;
      playTap(control.matches("summary") ? 0.84 : control.matches("a") ? 1.05 : 1);
    }
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [enabled]);

  function toggleSound() {
    const next = !enabled;
    setEnabled(next);
    try { localStorage.setItem(preference, next ? "on" : "off"); } catch { /* Keep the in-page setting. */ }
    if (next) playTap(1);
    else audio.current?.pause();
  }

  return (
    <button ref={toggle} type="button" className="interface-sound" onClick={toggleSound}
      aria-pressed={enabled} aria-label="Interface sounds" title={enabled ? "Mute interface sounds" : "Enable interface sounds"}>
      {enabled ? <Bell size={16} /> : <BellOff size={16} />}
    </button>
  );
}
