"use client";

import React from "react";

type DataTableProps = {
  data: Record<string, string | number>[]; // Actual row data
  loading: boolean;
  title?: string;
  onRowClick?: (row: Record<string, string | number>) => void;
  selectedRowId?: string | number | null; // _uniqueKey from parent
};

export default function DataTable({
  data,
  loading,
  title,
  onRowClick,
  selectedRowId,
}: DataTableProps) {
  const allKeys = new Set<string>();
  data.forEach((row) => {
    Object.keys(row).forEach((key) => allKeys.add(key));
  });

  // Exclude internal columns like _uniqueKey
  const headers = Array.from(allKeys).filter((key) => key !== "_uniqueKey");

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64 text-gray-500">
        Loading {title || "data"}...
      </div>
    );
  }

  if (!data.length) {
    return (
      <div className="flex items-center justify-center h-64 text-gray-500">
        No {title || "data"} available
      </div>
    );
  }

  return (
    <div className="overflow-x-auto max-h-[70vh] rounded-xl">
      <table className="min-w-full text-sm text-gray-800">
        <thead>
          <tr>
            {headers.map((header) => (
              <th
                key={header}
                className="px-6 py-3 text-left text-sm font-semibold text-gray-700 border-b border-gray-200"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, idx) => {
            // ✅ Match by _uniqueKey instead of Id
            const rowUniqueKey =
              (row as any)._uniqueKey || `${row.Id}-${idx}`;

            const isSelected =
              selectedRowId &&
              String(selectedRowId).trim() === String(rowUniqueKey).trim();

            return (
              <tr
                key={rowUniqueKey}
                onClick={() => onRowClick?.(row)}
                className={`cursor-pointer transition-colors ${isSelected
                  ? "bg-blue-500 text-white"
                  : idx % 2 === 0
                    ? "bg-white hover:bg-blue-50"
                    : "bg-gray-50 hover:bg-blue-50"
                  }`}
              >
                {headers.map((header) => (
                  <td
                    key={header}
                    className="px-6 py-3 border-b border-gray-100 whitespace-nowrap"
                  >
                    {String(row[header] ?? "")}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
