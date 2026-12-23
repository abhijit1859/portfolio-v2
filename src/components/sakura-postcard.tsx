"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

export function SakuraPostcard() {
  const [gust, setGust] = useState(0);

  useEffect(() => {
    if (!gust) return;
    // Clear the overlay after the last staggered blossom leaves the viewport.
    const timer = window.setTimeout(() => setGust(0), 4400);
    return () => window.clearTimeout(timer);
  }, [gust]);

  return (
    <>
      <button type="button" className="sakura-postcard" aria-label="Release falling cherry blossoms across the screen"
        title="Release falling cherry blossoms" onClick={() => setGust(value => value + 1)}>
        <Image src="/railway/sakura-station.webp" alt="" width={960} height={540} sizes="(max-width: 680px) 90vw, 250px" />
      </button>
      {gust > 0 && createPortal(
        <span key={gust} className="postcard-petals" aria-hidden="true">
          <i /><i /><i /><i /><i /><i /><i /><i /><i />
        </span>, document.body
      )}
    </>
  );
}
