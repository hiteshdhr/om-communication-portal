"use client";
import { useEffect, useState } from "react";
import { api } from "./api";

const PAGE_SIZE = 50;
const SEARCH_DELAY_MS = 300;

// Waits until the value has stopped changing for `delay` ms.
export function useDebounced<T>(value: T, delay = SEARCH_DELAY_MS): T {
  const [settled, setSettled] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setSettled(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);
  return settled;
}

function pageUrl(path: string, q: string, offset: number): string {
  const qs = new URLSearchParams({ limit: String(PAGE_SIZE), offset: String(offset) });
  if (q) qs.set("q", q);
  return `${path}${path.includes("?") ? "&" : "?"}${qs}`;
}

interface Loaded<T> { key: string; rows: T[]; hasMore: boolean }
interface Failure { key: string; message: string }
type RowsUpdate<T> = T[] | null | ((rows: T[] | null) => T[] | null);

// Loads an admin list 50 rows at a time. `search` is debounced, so typing in a
// search box sends one request after the user pauses, not one per keystroke.
//
// Results are stored with the filter + search they belong to (`key`). When the
// filter or search changes, the old rows stop matching and `rows` is null (the
// page shows its skeleton) until the new ones arrive. A slow reply for an old
// filter can never overwrite a newer one.
export function useList<T>(path: string, search = "") {
  const q = useDebounced(search.trim());
  const key = `${path}|${q}`;
  const firstPage = pageUrl(path, q, 0);
  const [loaded, setLoaded] = useState<Loaded<T> | null>(null);
  const [failure, setFailure] = useState<Failure | null>(null);
  const [loadingMore, setLoadingMore] = useState(false);
  const [reloads, setReloads] = useState(0);

  useEffect(() => {
    let cancelled = false;
    api<T[]>(firstPage)
      .then((page) => {
        if (cancelled) return;
        setLoaded({ key, rows: page, hasMore: page.length === PAGE_SIZE });
        setFailure(null);
      })
      .catch((e: Error) => {
        if (!cancelled) setFailure({ key, message: e.message });
      });
    return () => {
      cancelled = true;
    };
  }, [firstPage, key, reloads]);

  const current = loaded?.key === key ? loaded : null;
  const rows = current?.rows ?? null;
  const error = failure?.key === key ? failure.message : "";

  function setRows(next: RowsUpdate<T>) {
    setLoaded((s) => {
      if (!s || s.key !== key) return s;
      const updated = typeof next === "function" ? next(s.rows) : next;
      return updated ? { ...s, rows: updated } : s;
    });
  }

  function setError(message: string) {
    setFailure(message ? { key, message } : null);
  }

  async function loadMore() {
    if (!current) return;
    setLoadingMore(true);
    try {
      const page = await api<T[]>(pageUrl(path, q, current.rows.length));
      setLoaded((s) => (s?.key === key ? { key, rows: [...s.rows, ...page], hasMore: page.length === PAGE_SIZE } : s));
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoadingMore(false);
    }
  }

  return {
    rows,
    setRows,
    error,
    setError,
    reload: () => setReloads((n) => n + 1),
    hasMore: current?.hasMore ?? false,
    loadMore,
    loadingMore,
    searching: search.trim() !== "",
  };
}
