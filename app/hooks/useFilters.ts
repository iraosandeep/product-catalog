import { useEffect, useState, useMemo } from "react";
import { useQuery, useUpdateQuery } from "./useQuery";

export type UpdateFilterFunction<T> = <S extends keyof T>(
  name: S,
  newValue: T[S],
) => void;

export const useFilters = <T extends object>({
  initialValue,
  useQueryParams = false,
}: {
  initialValue: T;
  useQueryParams?: boolean;
}) => {
  const [value, setValue] = useState(initialValue);
  const query = useQuery();
  const { update, updateMultiple } = useUpdateQuery();

  const initialValueJSON = useMemo<string>(
    () => JSON.stringify(initialValue),
    [],
  );

  useEffect(() => {
    if (useQueryParams) {
      updateMultiple(
        Object.entries(initialValue)
          .map(([key, val]) => ({
            query: key,
            value: query.get(key) || val,
          }))
          .filter((entry) => entry.value),
      );
    }
  }, [initialValueJSON, useQueryParams]);

  const updateFilter: UpdateFilterFunction<T> = <S extends keyof T>(
    name: S,
    newValue: T[S],
  ) => {
    if (useQueryParams) {
      const updateValue = Array.isArray(newValue)
        ? (newValue as unknown[]).join(",")
        : newValue;
      update({ query: name as string, value: updateValue || null });
    }

    setValue((prev) => ({ ...prev, [name]: newValue }));
  };

  const getUpdateFilter =
    (name: Parameters<typeof updateFilter>[0]) =>
    (newValue: Parameters<typeof updateFilter>[1]) => {
      updateFilter(name, newValue);
    };

  const reset = (newValue: T = initialValue) => {
    if (useQueryParams) {
      updateMultiple(
        Object.entries(newValue).map(([key, val]) => ({
          query: key,
          value: val,
        })),
      );
    }
    setValue(newValue);
  };

  const queryStateValues = useMemo(
    () =>
      Object.keys(initialValue as object).reduce((acc, key) => {
        const queryValue = query.get(key);
        const baseValue = queryValue
          ? Array.isArray(initialValue[key as keyof T])
            ? queryValue.split(",")
            : queryValue
          : value[key as keyof T];

        acc[key as keyof T] = baseValue as T[keyof T];
        return acc;
      }, {} as T),
    [initialValue, query, value],
  );

  return {
    updateFilter,
    getUpdateFilter,
    reset,
    values: useQueryParams ? queryStateValues : value,
  };
};
