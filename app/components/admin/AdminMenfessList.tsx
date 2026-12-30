"use client";

import { useMemo, useState } from "react";
import { Clock3, Search } from "lucide-react";
import DeleteMenfessButton from "./DeleteMenfessButton";

export type AdminMenfess = {
  id: number;
  senderName: string | null;
  content: string;
  color: string;
  date: string;
  dateTime: string;
};

const MAX_SEARCH_LENGTH = 100;

type AdminMenfessListProps = {
  menfesses: AdminMenfess[];
};

export default function AdminMenfessList({ menfesses }: AdminMenfessListProps) {
  const [query, setQuery] = useState("");
  const trimmedQuery = query.trim();
  const normalizedQuery = trimmedQuery.toLowerCase();

  const filtered = useMemo(() => {
    if (!normalizedQuery) return menfesses;

    return menfesses.filter((menfess) =>
      menfess.content.toLowerCase().includes(normalizedQuery),
    );
  }, [menfesses, normalizedQuery]);

  return (
    <>
      <div className="mt-7 rounded-2xl border border-gray-100 bg-gray-50 p-4">
        <p className="text-xs font-medium text-gray-500">Total menfess</p>
        <p className="mt-1 text-2xl font-bold text-gray-900">{menfesses.length}</p>
      </div>
      <form
        role="search"
        onSubmit={(event) => event.preventDefault()}
        className="mt-7 flex flex-wrap items-center gap-2"
      >
        <div className="relative min-w-0 flex-1">
          <label htmlFor="admin-search" className="sr-only">
            Search menfess
          </label>
          <Search aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input
            id="admin-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            maxLength={MAX_SEARCH_LENGTH}
            autoComplete="off"
            className="w-full rounded-full border border-gray-200 bg-white py-3 pl-11 pr-4 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-black focus:ring-2 focus:ring-black/10"
          />
        </div>
        <button
          type="submit"
          className="rounded-full bg-black px-5 py-3 text-sm font-semibold text-white transition hover:bg-gray-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
        >
          Search
        </button>
        {query.length > 0 && (
          <button
            type="button"
            onClick={() => setQuery("")}
            className="rounded-full border border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/30"
          >
            Clear
          </button>
        )}
      </form>
      {trimmedQuery && (
        <p className="mt-3 text-sm text-gray-500">
          {filtered.length} result{filtered.length === 1 ? "" : "s"} for{" "}
          <span className="font-semibold text-gray-700">&ldquo;{trimmedQuery}&rdquo;</span>
        </p>
      )}

      <div className="mt-5 space-y-4">
        {filtered.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-gray-200 bg-white px-6 py-14 text-center">
            <Clock3 aria-hidden="true" className="mx-auto h-7 w-7 text-gray-400" />
            <p className="mt-3 font-semibold text-gray-900">
              {trimmedQuery ? "No matching menfess" : "No menfess yet"}
            </p>
            {trimmedQuery && (
              <p className="mt-1 text-sm text-gray-500">
                Try another keyword or{" "}
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="font-semibold text-gray-900 underline underline-offset-4 hover:text-black"
                >
                  clear the search
                </button>
                .
              </p>
            )}
          </div>
        ) : filtered.map((item) => (
          <article key={item.id} className="rounded-3xl border border-gray-100 bg-white p-5 shadow-[0_12px_35px_-28px_rgba(15,23,42,0.3)] sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <span className="h-3 w-3 rounded-full ring-1 ring-black/10" style={{ backgroundColor: item.color }} />
                <span>From <strong className="font-semibold text-gray-700">{item.senderName ?? "Anonim"}</strong></span>
                <span aria-hidden="true">·</span>
                <time dateTime={item.dateTime}>{item.date}</time>
              </div>
              <DeleteMenfessButton id={item.id} />
            </div>
            <p className="mt-4 whitespace-pre-wrap wrap-break-word text-sm leading-7 text-gray-800">{item.content}</p>
          </article>
        ))}
      </div>
    </>
  );
}
