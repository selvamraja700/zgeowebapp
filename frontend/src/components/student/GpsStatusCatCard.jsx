export default function GpsStatusCatCard({ status }) {
  const isOk = status === 'allowed';
  const isDenied = status === 'denied';

  const bg = isOk ? 'bg-emerald-50 border-emerald-300' : 'bg-rose-50 border-rose-300';
  const text = isOk ? 'text-emerald-800' : 'text-rose-800';

  const message = isOk
    ? 'No worries! GPS is ON – attendance tracking active.'
    : 'GPS is OFF – cannot store attendance. Please turn on location.';

  return (
    <div className={`rounded-xl border p-4 shadow-sm ${bg}`}>
      <div className="flex items-center gap-4">
        <div
          className={`flex h-16 w-16 items-center justify-center rounded-full text-3xl ${isOk ? 'bg-emerald-100' : 'bg-rose-100'}`}
        >
          😺
        </div>
        <div>
          <h2 className={`text-sm font-semibold ${text}`}>GPS Status</h2>
          <p className="mt-1 text-xs text-slate-700">{message}</p>
          {isDenied && (
            <p className="mt-1 text-[11px] text-slate-500">
              Enable location for this site in browser settings.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
