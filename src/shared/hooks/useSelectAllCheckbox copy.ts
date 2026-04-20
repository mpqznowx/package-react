import { useCallback, useMemo } from 'react';

const normalizeCode = (code: unknown) => String(code ?? '');

const uniqueCodes = (codes: string[]) => Array.from(new Set(codes));

type CodeInput = string | number | null | undefined;

export type ToggleSelectAllParams = {
  selectedCodes: CodeInput[];
  changedCode: CodeInput;
  checked: boolean;
};

export type UseSelectAllCheckboxParams = {
  allCodes: CodeInput[];
  selectAllCode?: CodeInput;
  fallbackEmptySelectAll?: boolean;
};

export const useSelectAllCheckbox = ({
  allCodes,
  selectAllCode,
  fallbackEmptySelectAll = true,
}: UseSelectAllCheckboxParams) => {
  const normalizedAllCodes = useMemo(
    () => uniqueCodes(allCodes.map((code) => normalizeCode(code))),
    [allCodes]
  );

  const resolvedSelectAllCode = useMemo(() => {
    const normalizedSelectAllCode =
      selectAllCode === undefined ? undefined : normalizeCode(selectAllCode);

    if (
      normalizedSelectAllCode !== undefined &&
      normalizedAllCodes.includes(normalizedSelectAllCode)
    ) {
      return normalizedSelectAllCode;
    }
    if (fallbackEmptySelectAll && normalizedAllCodes.includes('')) {
      return '';
    }
    return undefined;
  }, [normalizedAllCodes, selectAllCode, fallbackEmptySelectAll]);

  const sanitizeSelectedCodes = useCallback(
    (selectedCodes: CodeInput[] = []) => {
      const next = new Set(
        selectedCodes
          .map((code) => normalizeCode(code))
          .filter((code) => normalizedAllCodes.includes(code))
      );

      if (resolvedSelectAllCode === undefined) {
        return Array.from(next);
      }

      const normalCodes = normalizedAllCodes.filter((code) => code !== resolvedSelectAllCode);

      // If select-all code is included in initial/default selection,
      // treat it as "all checked" and include every normal code as well.
      if (next.has(resolvedSelectAllCode)) {
        normalCodes.forEach((code) => next.add(code));
        return Array.from(next);
      }

      const isAllChecked = normalCodes.length > 0 && normalCodes.every((code) => next.has(code));

      if (isAllChecked) {
        next.add(resolvedSelectAllCode);
      } else {
        next.delete(resolvedSelectAllCode);
      }

      return Array.from(next);
    },
    [normalizedAllCodes, resolvedSelectAllCode]
  );

  const getNextSelectedCodes = useCallback(
    ({ selectedCodes, changedCode, checked }: ToggleSelectAllParams) => {
      const changed = normalizeCode(changedCode);
      const next = new Set(sanitizeSelectedCodes(selectedCodes));

      if (resolvedSelectAllCode === undefined) {
        if (checked) {
          next.add(changed);
        } else {
          next.delete(changed);
        }
        return Array.from(next);
      }

      const normalCodes = normalizedAllCodes.filter((code) => code !== resolvedSelectAllCode);

      if (changed === resolvedSelectAllCode) {
        if (checked) {
          normalCodes.forEach((code) => next.add(code));
          next.add(resolvedSelectAllCode);
        } else {
          next.clear();
        }
        return Array.from(next);
      }

      if (checked) {
        next.add(changed);
      } else {
        next.delete(changed);
      }

      const isAllChecked = normalCodes.length > 0 && normalCodes.every((code) => next.has(code));
      if (isAllChecked) {
        next.add(resolvedSelectAllCode);
      } else {
        next.delete(resolvedSelectAllCode);
      }

      return Array.from(next);
    },
    [sanitizeSelectedCodes, normalizedAllCodes, resolvedSelectAllCode]
  );

  return {
    allCodes: normalizedAllCodes,
    selectAllCode: resolvedSelectAllCode,
    sanitizeSelectedCodes,
    getNextSelectedCodes,
  };
};
