"use client";

import { useMemo, useState } from "react";

export type SwipeCard = {
  id: string;
  name?: string | null;
  age?: number | null;
  bio?: string | null;
  photo?: string | null;
};

export function SwipeDeck({ cards, onSwipe }: { cards: SwipeCard[]; onSwipe?: (id: string, dir: "left" | "right") => void; }) {
  const [index, setIndex] = useState(0);
  const remaining = useMemo(() => cards.slice(index), [cards, index]);

  function handle(dir: "left" | "right") {
    const current = remaining[0];
    if (!current) return;
    onSwipe?.(current.id, dir);
    setIndex((i) => i + 1);
  }

  const current = remaining[0];
  return (
    <div className="w-full max-w-md mx-auto">
      {current ? (
        <div className="rounded-xl overflow-hidden border border-black/10 dark:border-white/15 bg-background shadow-sm">
          {current.photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={current.photo} alt={current.name ?? "Match"} className="w-full h-80 object-cover" />
          ) : (
            <div className="w-full h-80 grid place-items-center text-sm text-black/60 dark:text-white/60">No photo</div>
          )}
          <div className="p-4">
            <div className="font-semibold">
              {current.name ?? "Someone"}
              {typeof current.age === "number" ? <span className="text-black/60 dark:text-white/60"> · {current.age}</span> : null}
            </div>
            {current.bio ? <p className="text-sm text-black/70 dark:text-white/70 mt-1">{current.bio}</p> : null}
            <div className="flex gap-3 mt-4">
              <button onClick={() => handle("left")} className="flex-1 px-4 py-2 rounded border border-black/10 dark:border-white/15">Pass</button>
              <button onClick={() => handle("right")} className="flex-1 px-4 py-2 rounded bg-foreground text-background">Like</button>
            </div>
          </div>
        </div>
      ) : (
        <div className="text-center text-black/60 dark:text-white/60">You&apos;re all caught up!</div>
      )}
    </div>
  );
}

