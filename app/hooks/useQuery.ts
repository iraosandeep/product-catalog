import { useSearchParams } from "react-router";

export function useQuery() {
  const [searchParams] = useSearchParams();
  return searchParams;
}

export function useUpdateQuery() {
  const [, setSearchParams] = useSearchParams();

  function update({
    query,
    value,
  }: {
    query: string | symbol;
    value: unknown | null;
  }) {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (value === null || value === undefined || value === "") {
        next.delete(String(query));
      } else {
        next.set(String(query), String(value));
      }
      return next;
    });
  }

  function updateMultiple(
    entries: Array<{ query: string | symbol; value: unknown }>,
  ) {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      for (const { query, value } of entries) {
        if (value === null || value === undefined || value === "") {
          next.delete(String(query));
        } else {
          next.set(String(query), String(value));
        }
      }
      return next;
    });
  }

  return { update, updateMultiple };
}
