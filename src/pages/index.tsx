import { useMemo, useState } from "react";
import AppShell from "@/components/AppShell";
import LeftSidebar from "@/components/LeftSidebar";
import QuestionHeader from "@/components/QuestionHeader";
import SortTabs from "@/components/SortTabs";
import CommentCard from "@/components/CommentCard";
import BottomPromo from "@/components/BottomPromo";
import { comments as rawComments } from "@/pages/api/mock";

export default function Home() {
  const [sort, setSort] = useState<"best" | "new">("best");
  const [activeUniverse, setActiveUniverse] = useState<string | null>(null);
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const comments = useMemo(() => {
    let arr = [...rawComments];

    if (activeUniverse) {
      arr = arr.filter((c) => c.universe === activeUniverse);
    }

    if (activeTag) {
      arr = arr.filter((c) => c.tag.includes(activeTag));
    }

    if (sort === "best") {
      arr.sort((a, b) => b.upvotes - a.upvotes);
    } else {
      arr.sort((a, b) => b.createdAt - a.createdAt);
    }

    return arr;
  }, [sort, activeUniverse, activeTag]);

  return (
    <AppShell
      sidebar={
        <LeftSidebar
          activeUniverse={activeUniverse}
          activeTag={activeTag}
          onUniverseChange={(u) => {
            setActiveUniverse(u);
            setActiveTag(null); // optional: make filters exclusive
          }}
          onTagChange={(t) => {
            setActiveTag(t);
            setActiveUniverse(null); // optional
          }}
          onClear={() => {
            setActiveUniverse(null);
            setActiveTag(null);
          }}
        />
      }
    >
      <div className="space-y-4">
        <QuestionHeader />
        <SortTabs active={sort} onChange={setSort} />

        <div className="space-y-4 pt-2">
          {comments.map((c) => (
            <CommentCard key={c.id} c={c} />
          ))}

          {comments.length === 0 && (
            <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6 text-slate-300">
              No comments found for this filter.
            </div>
          )}
        </div>

        <BottomPromo />
      </div>
    </AppShell>
  );
}
