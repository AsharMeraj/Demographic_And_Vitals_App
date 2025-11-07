"use client";

import React from "react";

type DataTableProps<T> = {
  data: T[];
  title?: string;
  onRowClick?: (row: T) => void;
  selectedRowId?: string | number | null;
};

export default function DataTable<T extends Record<string, any>>({
  data,
  title,
  onRowClick,
  selectedRowId,
}: DataTableProps<T>) {
  if (!data.length) {
    return (
      <div className="flex items-center justify-center h-64 text-gray-500">
        No {title || "data"} available
      </div>
    );
  }

  // Dynamically generate headers from first row
  const headers = Object.keys(data[0]);

  return (
    <div className="overflow-x-auto max-h-[70vh] rounded-xl">
      <table className="min-w-full text-sm text-gray-800 border border-gray-200">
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
            // Use PhoneNumber, Id, or Timestamp as unique identifier for selection
            const rowId =
              (row as any).PhoneNumber ?? (row as any).Id ?? (row as any).Timestamp ?? idx;

            const isSelected =
              selectedRowId != null && String(rowId) === String(selectedRowId);

            return (
              <tr
                key={idx}
                onClick={() => onRowClick?.(row)}
                className={`cursor-pointer ${
                  isSelected
                    ? "bg-blue-100 hover:bg-blue-200"
                    : idx % 2 === 0
                    ? "bg-white hover:bg-blue-50"
                    : "bg-gray-50 hover:bg-blue-50"
                } transition-colors`}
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
