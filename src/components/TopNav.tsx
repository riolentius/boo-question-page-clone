export default function TopNav() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-slate-200/10" />
          <span className="font-semibold">boo</span>
        </div>

        <div className="hidden md:flex flex-1 items-center">
          <input
            className="w-full rounded-xl border border-slate-800 bg-slate-900 px-4 py-2 text-sm outline-none focus:border-slate-600"
            placeholder="Search"
          />
        </div>

        <nav className="hidden md:flex items-center gap-5 text-sm text-slate-300">
          <a className="hover:text-white" href="#">Questions</a>
          <a className="hover:text-white" href="#">Feed</a>
          <a className="hover:text-white" href="#">Universes</a>
        </nav>

        <button className="ml-auto rounded-xl bg-white px-4 py-2 text-sm font-semibold text-slate-900 hover:bg-slate-100">
          Sign In
        </button>
        {/* <div className="p-10 text-3xl font-bold bg-red-500 text-white">
          Tailwind test
        </div> */}
      </div>
    </header>
  );
}
