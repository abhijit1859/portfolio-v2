"use client";

import { useState, type ReactNode } from "react";
import { Pin } from "lucide-react";

export function ToolPin({ name, children }: { name: string; children: ReactNode }) {
  const [pinned, setPinned] = useState(false);
  return (
    <button type="button" className="tool-pin" aria-label={`Pin ${name}`} aria-pressed={pinned}
      title={`${pinned ? "Unpin" : "Pin"} ${name}`} onClick={() => setPinned(value => !value)}>
      {children}{name}
      {pinned && <Pin className="pin-mark" size={13} aria-hidden="true" />}
    </button>
  );
}
