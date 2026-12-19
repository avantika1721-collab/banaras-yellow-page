"use client";

import { useState } from "react";

export function ShareButton({ title }: { title: string }) {
  const [note, setNote] = useState("");

  async function share() {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setNote("Link copied");
    } catch {
      setNote(url);
    }
  }

  return (
    <div className="share-row">
      <button className="btn btn-line" type="button" onClick={share}>
        Share listing
      </button>
      {note ? <span className="share-note">{note}</span> : null}
    </div>
  );
}
