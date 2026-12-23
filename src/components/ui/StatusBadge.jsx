const tones = {
  "Live V2": "border-emerald-200 bg-emerald-50 text-emerald-900",
  "Locally Validated": "border-teal-200 bg-teal-50 text-teal-900",
  "Hardware Validated": "border-teal-200 bg-teal-50 text-teal-900",
  "Completed Client Project": "border-sky-200 bg-sky-50 text-sky-900",
  "In Development": "border-amber-200 bg-amber-50 text-amber-900",
};

export default function StatusBadge({ status }) {
  return (
    <span className={`inline-flex max-w-full items-center rounded-full border px-2.5 py-1 text-xs leading-4 font-semibold ${tones[status] ?? "border-slate-200 bg-slate-50 text-slate-800"}`}>
      {status}
    </span>
  );
}
