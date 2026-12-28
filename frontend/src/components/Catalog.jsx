import { useMemo, useState } from "react";
import useList from "./useList";

// The searchable list used by the Courses and Tests pages.
function Catalog({ title, intro, load, listKey, noun, groupBy, searchIn, children }) {
  const { items, loading, error, slow, retry } = useList(load, listKey);
  const [search, setSearch] = useState("");
  const [group, setGroup] = useState("All");

  const groups = useMemo(() => ["All", ...new Set(items.map((item) => item[groupBy]).filter(Boolean))], [items, groupBy]);
  const query = search.trim().toLowerCase();
  const shown = items.filter(
    (item) =>
      (group === "All" || item[groupBy] === group) &&
      searchIn.some((name) => item[name]?.toLowerCase().includes(query))
  );

  return (
    <main className="min-h-[70vh]">
      <div className="bg-sheet">
        <div className="shell pt-12 pb-10 sm:pt-16 sm:pb-12">
          <h1 className="max-w-2xl text-4xl leading-[1.08] font-semibold tracking-tight sm:text-5xl">{title}</h1>
          <p className="mt-4 max-w-xl text-lg text-muted">{intro}</p>
        </div>
      </div>

      <div className="shell py-10">
        {items.length > 0 && (
          <div className="flex flex-wrap items-center gap-3">
            <input type="search" aria-label={`Search ${noun}`} placeholder={`Search ${noun}`} value={search} onChange={(e) => setSearch(e.target.value)} className="field sm:max-w-xs" />
            {groups.length > 2 && (
              <div role="group" aria-label="Filter" className="flex flex-wrap gap-1">
                {groups.map((name) => (
                  <button key={name} type="button" aria-pressed={group === name} onClick={() => setGroup(name)} className={`min-h-12 rounded-xl px-4 font-medium ${group === name ? "bg-sheet text-print" : "hover:bg-wash"}`}>
                    {name}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {loading && (
          <div role="status">
            <p className="text-muted">{slow ? "Waking up the server. The first visit can take up to a minute." : `Loading ${noun}…`}</p>
            {[0, 1, 2].map((i) => <div key={i} className="mt-4 h-32 animate-pulse rounded-2xl bg-slate-100" />)}
          </div>
        )}

        {error && (
          <div role="alert" className="rounded-2xl bg-sheet p-6 sm:p-8">
            <p className="text-lg font-semibold">{error}</p>
            <button type="button" onClick={retry} className="btn mt-5">Try again</button>
          </div>
        )}

        {!loading && !error && shown.length === 0 && (
          <div className="mt-8 rounded-2xl bg-wash p-6 sm:p-8">
            <p className="text-lg font-semibold">No {noun} found</p>
            <p className="mt-1 text-muted">{items.length ? "Try another word, or choose All." : "Please check back soon."}</p>
          </div>
        )}

        <ul className="mt-4 divide-y divide-line">{shown.map((item) => <li key={item._id} className="py-7">{children(item)}</li>)}</ul>
      </div>
    </main>
  );
}

export function Row({ title, text, facts, actions }) {
  return (
    <article className="grid gap-5 lg:grid-cols-[1.5fr_1fr_auto] lg:items-center lg:gap-10">
      <div className="min-w-0">
        <h2 className="text-2xl font-semibold tracking-tight wrap-anywhere">{title}</h2>
        {text && <p className="mt-1 max-w-xl text-muted wrap-anywhere">{text}</p>}
      </div>
      <dl className="flex flex-wrap gap-x-8 gap-y-3">
        {facts.map(([label, value]) => (
          <div key={label}>
            <dt className="text-sm text-muted">{label}</dt>
            <dd className="font-semibold tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>
      <div className="flex flex-wrap gap-2">{actions}</div>
    </article>
  );
}

export default Catalog;
