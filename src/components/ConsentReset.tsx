"use client";

export default function ConsentReset() {
  return (
    <button type="button" className="button button-outline" onClick={() => window.dispatchEvent(new Event("reset-consent"))}>
      Change my analytics choice
    </button>
  );
}
