export default function BottomPromo() {
  return (
    <div className="mt-10 rounded-2xl border border-slate-800 bg-gradient-to-b from-slate-900/60 to-slate-950/20 p-6">
      <div className="text-lg font-bold">Meet New People</div>
      <p className="mt-2 text-sm text-slate-300">
        Find friends and deeper connections. Download the app or join now.
      </p>

      <div className="mt-4 flex flex-wrap gap-3">
        <button className="rounded-xl bg-white px-4 py-2 text-sm font-semibold text-slate-900 hover:bg-slate-100">
          Join Now
        </button>
        <button className="rounded-xl border border-slate-700 px-4 py-2 text-sm font-semibold text-slate-200 hover:bg-slate-800">
          Downloads
        </button>
      </div>
    </div>
  );
}
