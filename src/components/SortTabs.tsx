export default function SortTabs({
  active,
  onChange,
}: {
  active: "best" | "new";
  onChange: (val: "best" | "new") => void;
}) {
  const tabClass = (key: "best" | "new") =>
    `rounded-xl px-3 py-2 text-sm font-semibold ${
      active === key
        ? "bg-slate-200 text-slate-900"
        : "text-slate-300 hover:bg-slate-800"
    }`;

  return (
    <div className="mt-4 flex gap-2">
      <button className={tabClass("best")} onClick={() => onChange("best")}>
        Best
      </button>
      <button className={tabClass("new")} onClick={() => onChange("new")}>
        New
      </button>
    </div>
  );
}

