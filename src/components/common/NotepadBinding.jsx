export default function NotepadBinding() {
  return (
    <div className="kx-notepad-binding" aria-hidden="true">
      {Array.from({ length: 8 }, (_, index) => (
        <span className="kx-notepad-binding__ring" key={index} />
      ))}
    </div>
  );
}
