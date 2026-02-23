import { useState, useCallback, useMemo } from 'react';
import type { PaginationState, MemberFilters } from '../types';

export const useTable = <T>(
  initialPageSize: number = 50,
  initialPageIndex: number = 0
) => {
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: initialPageIndex,
    pageSize: initialPageSize,
  });

  const [sorting, setSorting] = useState<Array<{ id: string; desc: boolean }>>([]);
  const [filters, setFilters] = useState<MemberFilters>({});

  const resetPagination = useCallback(() => {
    setPagination({
      pageIndex: 0,
      pageSize: initialPageSize,
    });
  }, [initialPageSize]);

  const resetFilters = useCallback(() => {
    setFilters({});
    resetPagination();
  }, [resetPagination]);

  const updateFilters = useCallback((newFilters: Partial<MemberFilters>) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
    resetPagination();
  }, [resetPagination]);

  const updateSorting = useCallback((newSorting: Array<{ id: string; desc: boolean }>) => {
    setSorting(newSorting);
  }, []);

  const resetTable = useCallback(() => {
    resetFilters();
    setSorting([]);
  }, [resetFilters]);

  const tableState = useMemo(() => ({
    pagination,
    sorting,
    filters,
  }), [pagination, sorting, filters]);

  return {
    tableState,
    pagination,
    sorting,
    filters,
    setPagination,
    setSorting,
    setFilters,
    updateFilters,
    updateSorting,
    resetPagination,
    resetFilters,
    resetTable,
  };
};