"use client";
import { useCallback, useEffect, useState } from "react";
import { api } from "./api";

export function useList<T>(path: string) {
  const [rows, setRows] = useState<T[] | null>(null);
  const [error, setError] = useState("");

  const reload = useCallback(() => {
    api<T[]>(path).then(setRows).catch((e: Error) => setError(e.message));
  }, [path]);

  useEffect(reload, [reload]);
  return { rows, setRows, error, reload };
}
