export default function InfoPanel({ nowMessage }) {
  return (
    <div className="mt-4 rounded-xl border bg-white p-4 text-sm text-slate-800 shadow-sm">
      <p>{nowMessage}</p>
    </div>
  );
}
