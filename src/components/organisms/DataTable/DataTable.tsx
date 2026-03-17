import React, { useState, useMemo, useCallback } from 'react';
import { cn } from '../../../utils/cn';
import { Checkbox } from '../../atoms/Checkbox';
import styles from './DataTable.module.css';

/* ─── Types ─── */

export type SortDirection = 'asc' | 'desc' | null;

export interface DataTableColumn<T = any> {
  id: string;
  header: string;
  accessor: keyof T | ((row: T) => React.ReactNode);
  sortable?: boolean;
  width?: string;
  align?: 'left' | 'center' | 'right';
  renderCell?: (value: any, row: T, index: number) => React.ReactNode;
}

export interface DataTableAction<T = any> {
  label: string;
  icon?: React.ReactNode;
  onClick: (selectedRows: T[]) => void;
  variant?: 'default' | 'danger';
  disabled?: boolean;
}

export interface DataTableProps<T = any> {
  columns: DataTableColumn<T>[];
  data: T[];
  keyExtractor: (row: T) => string;

  /** Pagination */
  pageSize?: number;
  pageSizeOptions?: number[];
  currentPage?: number;
  onPageChange?: (page: number) => void;
  totalItems?: number;

  /** Sorting */
  sortColumn?: string;
  sortDirection?: SortDirection;
  onSort?: (columnId: string, direction: SortDirection) => void;

  /** Selection & Bulk actions */
  selectable?: boolean;
  selectedKeys?: string[];
  onSelectionChange?: (keys: string[]) => void;
  bulkActions?: DataTableAction<T>[];

  /** Row action */
  onRowClick?: (row: T) => void;
  rowActions?: (row: T) => React.ReactNode;

  /** States */
  loading?: boolean;
  emptyMessage?: string;
  dense?: boolean;
  striped?: boolean;
  stickyHeader?: boolean;
  className?: string;
}

export function DataTable<T>({
  columns,
  data,
  keyExtractor,
  pageSize: controlledPageSize,
  pageSizeOptions = [10, 25, 50, 100],
  currentPage: controlledPage,
  onPageChange,
  totalItems,
  sortColumn: controlledSort,
  sortDirection: controlledDir,
  onSort,
  selectable = false,
  selectedKeys: controlledSelected,
  onSelectionChange,
  bulkActions = [],
  onRowClick,
  rowActions,
  loading = false,
  emptyMessage = 'Nenhum registro encontrado.',
  dense = false,
  striped = false,
  stickyHeader = false,
  className,
}: DataTableProps<T>) {
  // Internal state (controlled or uncontrolled)
  const [internalPage, setInternalPage] = useState(1);
  const [internalPageSize, setInternalPageSize] = useState(controlledPageSize || pageSizeOptions[0]);
  const [internalSort, setInternalSort] = useState<string | null>(null);
  const [internalDir, setInternalDir] = useState<SortDirection>(null);
  const [internalSelected, setInternalSelected] = useState<string[]>([]);

  const page = controlledPage ?? internalPage;
  const pageSize = controlledPageSize ?? internalPageSize;
  const sortCol = controlledSort ?? internalSort;
  const sortDir = controlledDir ?? internalDir;
  const selected = controlledSelected ?? internalSelected;

  const setPage = onPageChange ?? setInternalPage;
  const setSelected = onSelectionChange ?? setInternalSelected;

  // Sort data
  const sortedData = useMemo(() => {
    if (!sortCol || !sortDir) return data;
    const col = columns.find((c) => c.id === sortCol);
    if (!col) return data;

    return [...data].sort((a, b) => {
      const accessor = col.accessor;
      const aVal = typeof accessor === 'function' ? accessor(a) : (a as any)[accessor];
      const bVal = typeof accessor === 'function' ? accessor(b) : (b as any)[accessor];
      const cmp = String(aVal).localeCompare(String(bVal), undefined, { numeric: true });
      return sortDir === 'asc' ? cmp : -cmp;
    });
  }, [data, sortCol, sortDir, columns]);

  // Paginate
  const total = totalItems ?? sortedData.length;
  const totalPages = Math.ceil(total / pageSize);
  const pageData = totalItems
    ? sortedData // server-side pagination
    : sortedData.slice((page - 1) * pageSize, page * pageSize);

  // Selection
  const allPageKeys = pageData.map(keyExtractor);
  const allSelected = allPageKeys.length > 0 && allPageKeys.every((k) => selected.includes(k));
  const someSelected = allPageKeys.some((k) => selected.includes(k)) && !allSelected;

  const toggleAll = useCallback(() => {
    if (allSelected) {
      setSelected(selected.filter((k) => !allPageKeys.includes(k)));
    } else {
      setSelected([...new Set([...selected, ...allPageKeys])]);
    }
  }, [allSelected, allPageKeys, selected, setSelected]);

  const toggleRow = useCallback(
    (key: string) => {
      setSelected(
        selected.includes(key) ? selected.filter((k) => k !== key) : [...selected, key]
      );
    },
    [selected, setSelected]
  );

  const handleSort = (colId: string) => {
    let newDir: SortDirection;
    if (sortCol !== colId) newDir = 'asc';
    else if (sortDir === 'asc') newDir = 'desc';
    else newDir = null;

    if (onSort) {
      onSort(colId, newDir);
    } else {
      setInternalSort(newDir ? colId : null);
      setInternalDir(newDir);
    }
  };

  const getSelectedRows = () => data.filter((row) => selected.includes(keyExtractor(row)));

  const SortIcon = ({ col }: { col: string }) => {
    if (sortCol !== col) return <span className={styles.sortIcon} aria-hidden="true">⇅</span>;
    return (
      <span className={cn(styles.sortIcon, styles.sortActive)} aria-hidden="true">
        {sortDir === 'asc' ? '↑' : '↓'}
      </span>
    );
  };

  return (
    <div className={cn(styles.container, className)}>
      {/* Bulk actions bar */}
      {selectable && selected.length > 0 && bulkActions.length > 0 && (
        <div className={styles.bulkBar} role="toolbar" aria-label="Ações em lote">
          <span className={styles.bulkCount}>{selected.length} selecionado(s)</span>
          <div className={styles.bulkActions}>
            {bulkActions.map((action, i) => (
              <button
                key={i}
                type="button"
                className={cn(styles.bulkBtn, action.variant === 'danger' && styles.bulkBtnDanger)}
                onClick={() => action.onClick(getSelectedRows())}
                disabled={action.disabled}
              >
                {action.icon}
                {action.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            className={styles.bulkClear}
            onClick={() => setSelected([])}
            aria-label="Limpar seleção"
          >
            ✕ Limpar
          </button>
        </div>
      )}

      {/* Table */}
      <div className={styles.tableWrapper}>
        <table
          className={cn(
            styles.table,
            dense && styles.dense,
            striped && styles.striped,
            stickyHeader && styles.stickyHeader
          )}
          role="grid"
          aria-busy={loading}
        >
          <thead>
            <tr>
              {selectable && (
                <th className={cn(styles.th, styles.thCheck)} scope="col">
                  <Checkbox
                    checked={allSelected}
                    indeterminate={someSelected}
                    onChange={toggleAll}
                    aria-label="Selecionar todos"
                  />
                </th>
              )}
              {columns.map((col) => (
                <th
                  key={col.id}
                  className={cn(styles.th, col.align && styles[`align_${col.align}`])}
                  style={col.width ? { width: col.width } : undefined}
                  scope="col"
                  aria-sort={
                    sortCol === col.id
                      ? sortDir === 'asc'
                        ? 'ascending'
                        : 'descending'
                      : undefined
                  }
                >
                  {col.sortable ? (
                    <button
                      type="button"
                      className={styles.sortBtn}
                      onClick={() => handleSort(col.id)}
                    >
                      {col.header}
                      <SortIcon col={col.id} />
                    </button>
                  ) : (
                    col.header
                  )}
                </th>
              ))}
              {rowActions && (
                <th className={cn(styles.th, styles.thActions)} scope="col">
                  Ações
                </th>
              )}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              Array.from({ length: pageSize }, (_, i) => (
                <tr key={`skel-${i}`} className={styles.skeletonRow}>
                  {selectable && <td className={styles.td}><div className={cn(styles.skeletonCell, styles.shimmer)} style={{ width: 20 }} /></td>}
                  {columns.map((col) => (
                    <td key={col.id} className={styles.td}>
                      <div className={cn(styles.skeletonCell, styles.shimmer)} />
                    </td>
                  ))}
                  {rowActions && <td className={styles.td}><div className={cn(styles.skeletonCell, styles.shimmer)} style={{ width: 60 }} /></td>}
                </tr>
              ))
            ) : pageData.length === 0 ? (
              <tr>
                <td
                  className={styles.emptyCell}
                  colSpan={columns.length + (selectable ? 1 : 0) + (rowActions ? 1 : 0)}
                >
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              pageData.map((row, rowIdx) => {
                const key = keyExtractor(row);
                const isSelected = selected.includes(key);
                return (
                  <tr
                    key={key}
                    className={cn(
                      styles.tr,
                      isSelected && styles.trSelected,
                      onRowClick && styles.trClickable
                    )}
                    onClick={() => onRowClick?.(row)}
                    aria-selected={selectable ? isSelected : undefined}
                  >
                    {selectable && (
                      <td className={cn(styles.td, styles.tdCheck)} onClick={(e) => e.stopPropagation()}>
                        <Checkbox
                          checked={isSelected}
                          onChange={() => toggleRow(key)}
                          aria-label={`Selecionar linha ${rowIdx + 1}`}
                        />
                      </td>
                    )}
                    {columns.map((col) => {
                      const value =
                        typeof col.accessor === 'function'
                          ? col.accessor(row)
                          : (row as any)[col.accessor];
                      return (
                        <td
                          key={col.id}
                          className={cn(styles.td, col.align && styles[`align_${col.align}`])}
                        >
                          {col.renderCell ? col.renderCell(value, row, rowIdx) : value}
                        </td>
                      );
                    })}
                    {rowActions && (
                      <td className={cn(styles.td, styles.tdActions)} onClick={(e) => e.stopPropagation()}>
                        {rowActions(row)}
                      </td>
                    )}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className={styles.pagination} role="navigation" aria-label="Paginação da tabela">
          <div className={styles.pageInfo}>
            <label className={styles.pageSizeLabel}>
              Exibindo
              <select
                className={styles.pageSizeSelect}
                value={pageSize}
                onChange={(e) => {
                  const newSize = Number(e.target.value);
                  setInternalPageSize(newSize);
                  setPage(1);
                }}
              >
                {pageSizeOptions.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
              de {total}
            </label>
          </div>
          <div className={styles.pageButtons}>
            <button
              type="button"
              className={styles.pageBtn}
              onClick={() => setPage(1)}
              disabled={page <= 1}
              aria-label="Primeira página"
            >
              «
            </button>
            <button
              type="button"
              className={styles.pageBtn}
              onClick={() => setPage(page - 1)}
              disabled={page <= 1}
              aria-label="Página anterior"
            >
              ‹
            </button>
            <span className={styles.pageIndicator}>
              {page} de {totalPages}
            </span>
            <button
              type="button"
              className={styles.pageBtn}
              onClick={() => setPage(page + 1)}
              disabled={page >= totalPages}
              aria-label="Próxima página"
            >
              ›
            </button>
            <button
              type="button"
              className={styles.pageBtn}
              onClick={() => setPage(totalPages)}
              disabled={page >= totalPages}
              aria-label="Última página"
            >
              »
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

DataTable.displayName = 'DataTable';
