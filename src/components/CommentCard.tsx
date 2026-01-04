import type { Comment } from "@/pages/api/mock";
import Image from "next/image";

export default function CommentCard({ c }: { c: Comment }) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-950 p-5 text-slate-100">
      <div className="flex items-start gap-4">
        <div className="h-10 w-10 shrink-0 rounded-full bg-slate-200/10 flex items-center justify-center text-sm font-semibold">
          {c.name.charAt(0).toUpperCase() || "U"}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <span className="font-semibold text-slate-100">{c.name}</span>
            <span className="text-slate-500">•</span>
            <span className="text-slate-400">{c.time}</span>
            <span className="ml-2 rounded-full border border-slate-700 px-2 py-0.5 text-xs text-slate-300">
              {c.tag.join(" ")}
            </span>
          </div>

          <div className="mt-2 flex flex-wrap gap-2">
            {c.stats.map((s) => (
              <div
                key={s.label}
                className="rounded-xl border border-slate-800 bg-slate-950/40 px-3 py-2 text-xs text-slate-300"
              >
                <div className="text-slate-500">{s.label}</div>
                <div className="font-semibold text-slate-200">{s.value}</div>
              </div>
            ))}
          </div>

          <p className="mt-3 text-sm leading-relaxed text-slate-200">
            {c.text}
          </p>

          {c.mediaUrl && (
            <div className="mt-4 overflow-hidden rounded-2xl border border-slate-800 bg-slate-950/40">
              <div className="relative aspect-video">
                <Image
                  src={c.mediaUrl}
                  alt={c.mediaAlt ?? "Comment media"}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 720px"
                  priority={c.id === "1"}
                />
              </div>
            </div>
          )}

          <div className="mt-4 flex items-center gap-4 text-sm text-slate-400">
            <button className="hover:text-white">▲ {c.upvotes}</button>
            <button className="hover:text-white">💬 {c.replies}</button>
            <button className="ml-auto rounded-xl border border-slate-700 px-3 py-2 text-sm hover:bg-slate-800">
              Reply
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
