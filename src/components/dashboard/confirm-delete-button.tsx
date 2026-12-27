"use client";

export default function ConfirmDeleteButton() {
  return (
    <button
      type="submit"
      className="studio-icon danger"
      aria-label="Delete website"
      title="Delete website"
      onClick={(event) => {
        if (!window.confirm("Delete this website permanently? This cannot be undone.")) {
          event.preventDefault();
        }
      }}
    >
      <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6m4 4v6m6-6v6"/></svg>
    </button>
  );
}
