import { questions } from "@/pages/api/mock";

export default function QuestionHeader() {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-950 p-5 text-slate-100">
      <div className="text-xs font-semibold uppercase tracking-wide text-slate-400">
        {questions.meta.label}
      </div>

      <h1 className="mt-2 text-2xl font-bold leading-snug">
        {questions.title}
      </h1>

      <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-slate-400">
        <span>{questions.meta.date}</span>
        <span>•</span>
        <span>{questions.meta.likes} likes</span>
        <span>•</span>
        <span>{questions.meta.comments} comments</span>

        <button className="ml-auto rounded-xl bg-indigo-500 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-400">
          Comment
        </button>
      </div>
    </div>
  );
}
