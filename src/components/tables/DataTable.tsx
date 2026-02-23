import React from 'react';
import {
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  getPaginationRowModel,
  useReactTable,
} from '@tanstack/react-table';
import type { ColumnDef, SortingState } from '@tanstack/react-table';
import { ChevronUp, ChevronDown, ChevronsUp, ChevronsDown } from 'lucide-react';
import { useTable as useTableHook } from '../../hooks/useTable';

interface DataTableProps<TData> {
  columns: ColumnDef<TData>[];
  data: TData[];
  isLoading?: boolean;
  emptyMessage?: string;
  pageSize?: number;
  onRowAction?: (action: string, row: TData) => void;
}

export function DataTable<TData>({
  columns,
  data,
  isLoading = false,
  emptyMessage = "No data available",
  pageSize = 50,
  onRowAction,
}: DataTableProps<TData>) {
  const {
    tableState,
    pagination,
    sorting,
    setPagination,
    setSorting,
  } = useTableHook(pageSize);

  const table = useReactTable({
    data,
    columns,
    state: {
      pagination,
      sorting,
    },
    onPaginationChange: setPagination,
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    manualPagination: false,
    manualSorting: false,
  });

  const handleSort = (columnId: string) => {
    const currentSort = sorting.find(s => s.id === columnId);
    let newSort: SortingState;

    if (!currentSort) {
      newSort = [{ id: columnId, desc: false }];
    } else if (currentSort.desc === false) {
      newSort = [{ id: columnId, desc: true }];
    } else {
      newSort = [];
    }

    setSorting(newSort);
  };

  return (
    <div className="card">
      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200 sticky top-0 z-10">
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  const isSortable = header.column.getCanSort();
                  const currentSort = sorting.find(s => s.id === header.id);
                  
                  return (
                    <th
                      key={header.id}
                      className={`px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer select-none hover:bg-gray-100 ${
                        isSortable ? 'hover:text-gray-700' : ''
                      }`}
                      onClick={() => isSortable && handleSort(header.id)}
                    >
                      <div className="flex items-center gap-2">
                        {flexRender(header.column.columnDef.header, header.getContext())}
                        {isSortable && (
                          <div className="flex flex-col">
                            <ChevronUp 
                              className={`w-3 h-3 ${currentSort?.desc === false ? 'text-primary' : 'text-gray-400'}`}
                            />
                            <ChevronDown 
                              className={`w-3 h-3 ${currentSort?.desc === true ? 'text-primary' : 'text-gray-400'}`}
                            />
                          </div>
                        )}
                      </div>
                    </th>
                  );
                })}
              </tr>
            ))}
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {isLoading ? (
              // Loading state
              Array.from({ length: pageSize }).map((_, index) => (
                <tr key={index} className="animate-pulse">
                  {columns.map((_, colIndex) => (
                    <td key={colIndex} className="px-4 py-4">
                      <div className="h-4 bg-gray-200 rounded"></div>
                    </td>
                  ))}
                </tr>
              ))
            ) : table.getRowModel().rows.length === 0 ? (
              // Empty state
              <tr>
                <td colSpan={columns.length} className="px-4 py-8 text-center text-gray-500">
                  <div className="flex flex-col items-center justify-center py-8">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                      <span className="text-2xl">📊</span>
                    </div>
                    <p className="text-lg font-medium text-gray-600">{emptyMessage}</p>
                  </div>
                </td>
              </tr>
            ) : (
              // Data rows
              table.getRowModel().rows.map((row) => (
                <tr key={row.id} className="hover:bg-gray-50">
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id} className="px-4 py-4 text-sm text-gray-900">
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {!isLoading && table.getRowModel().rows.length > 0 && (
        <div className="flex items-center justify-between px-4 py-3 border-t border-gray-200">
          <div className="flex items-center gap-4 text-sm text-gray-700">
            <span>
              Showing {table.getState().pagination.pageIndex * table.getState().pagination.pageSize + 1}{' '}
              to {Math.min(
                (table.getState().pagination.pageIndex + 1) * table.getState().pagination.pageSize,
                table.getCoreRowModel().rows.length
              )}{' '}
              of {table.getCoreRowModel().rows.length} entries
            </span>
            
            <div className="flex items-center gap-2">
              <label className="text-gray-600">Page size:</label>
              <select
                value={table.getState().pagination.pageSize}
                onChange={(e) => {
                  table.setPageSize(Number(e.target.value));
                }}
                className="input w-20"
              >
                <option value={25}>25</option>
                <option value={50}>50</option>
                <option value={100}>100</option>
                <option value={200}>200</option>
              </select>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => table.setPageIndex(0)}
              disabled={!table.getCanPreviousPage()}
              className="btn-secondary px-3 py-1 text-sm"
            >
              {'<<'}
            </button>
            <button
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
              className="btn-secondary px-3 py-1 text-sm"
            >
              {'<'}
            </button>
            <button
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}
              className="btn-secondary px-3 py-1 text-sm"
            >
              {'>'}
            </button>
            <button
              onClick={() => table.setPageIndex(table.getPageCount() - 1)}
              disabled={!table.getCanNextPage()}
              className="btn-secondary px-3 py-1 text-sm"
            >
              {'>>'}
            </button>
            
            <span className="text-sm text-gray-600">
              Page {table.getState().pagination.pageIndex + 1} of {table.getPageCount()}
            </span>
            
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">Go to page:</span>
              <input
                type="number"
                defaultValue={table.getState().pagination.pageIndex + 1}
                onChange={(e) => {
                  const page = e.target.value ? Number(e.target.value) - 1 : 0;
                  table.setPageIndex(page);
                }}
                className="input w-16"
                min="1"
                max={table.getPageCount()}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}