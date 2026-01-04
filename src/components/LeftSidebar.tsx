import { universes } from "@/pages/api/mock";

const tags = ["#Questions", "#Relationships", "#Love"];

export default function LeftSidebar({
  activeUniverse,
  activeTag,
  onUniverseChange,
  onTagChange,
  onClear,
}: {
  activeUniverse: string | null;
  activeTag: string | null;
  onUniverseChange: (universe: string | null) => void;
  onTagChange: (tag: string | null) => void;
  onClear: () => void;
}) {
  const itemClass = (active: boolean) =>
    `block px-3 py-1 rounded-full hover:bg-slate-800 cursor-pointer ${
      active ? "bg-slate-800 font-semibold" : ""
    }`;

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-slate-800 bg-slate-950 p-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-slate-200">Universes</h3>
          {(activeUniverse || activeTag) && (
            <button
              className="text-xs text-slate-400 hover:text-white"
              onClick={onClear}
            >
              Clear
            </button>
          )}
        </div>

        <div className="mt-3 space-y-1">
          {universes.map((u) => (
            <button
              key={u}
              className={itemClass(activeUniverse === u)}
              onClick={() => onUniverseChange(u)}
            >
              {u}
            </button>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-slate-800 bg-slate-950 p-4">
        <h3 className="text-sm font-semibold text-slate-200">Tags</h3>
        <div className="mt-3 space-y-1">
          {tags.map((t) => (
            <button
              key={t}
              className={itemClass(activeTag === t)}
              onClick={() => onTagChange(t)}
            >
              {t}
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
