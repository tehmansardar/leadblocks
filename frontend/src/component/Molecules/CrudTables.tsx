import React from "react";
import {
  useReactTable,
  getCoreRowModel,
  getPaginationRowModel,
  flexRender,
} from "@tanstack/react-table";
// import Pagination from "./Pagination";
// import PageSizeSelect from "./PageSizeSelect";
// import { LuArrowDownUp } from "react-icons/lu";

interface ContactsTableProps {
  columns: any[];
  data: any[];
}

const CrudTables: React.FC<ContactsTableProps> = ({ columns, data }) => {
  const table = useReactTable({
    columns,
    data,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  return (
    <div className="w-full bg-gray-100 p-3">
      {/* Table Container with scroll and custom scrollbar */}
      <div
        className="h-[63.5vh] w-full overflow-y-scroll rounded-md bg-gray-100"
        style={{
          scrollbarWidth: "thin",
          scrollbarColor: "#b8b8b8 #E3E3E3",
        }}
      >
        <table className="min-w-full border-collapse">
          <thead>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id} className="bg-white">
                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    className="text-start text-gray-700 text-sm font-medium capitalize px-2 py-2"
                  >
                    <div className="flex items-center">
                      {flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                      {/* <LuArrowDownUp className="ml-1 text-gray-700 text-sm" /> */}
                    </div>
                  </th>
                ))}
              </tr>
            ))}
          </thead>

          <tbody>
            {table.getRowModel().rows.map((row) => (
              <tr
                key={row.id}
                className="bg-white shadow-md mb-2 transition-shadow duration-200 hover:shadow-lg"
              >
                {row.getVisibleCells().map((cell) => (
                  <td
                    key={cell.id}
                    className="text-gray-700 text-sm font-medium px-2 py-2"
                  >
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer with Pagination */}
      {/* <div className="flex items-center justify-between bg-gray-200 mt-4 px-6 py-2 rounded">
        <span className="text-gray-700 text-sm font-medium">
          Total Active Record: {data.length}
        </span>
        <div className="flex items-center space-x-4">
          <Pagination
            canPreviousPage={table.getCanPreviousPage()}
            canNextPage={table.getCanNextPage()}
            pageOptions={table.getPageOptions()}
            pageCount={table.getPageCount()}
            gotoPage={table.setPageIndex}
            nextPage={table.nextPage}
            previousPage={table.previousPage}
            pageIndex={table.getState().pagination.pageIndex}
          />
          <PageSizeSelect
            setPageSize={table.setPageSize}
            pageSize={table.getState().pagination.pageSize}
          />
        </div>
      </div> */}
    </div>
  );
};

export default CrudTables;
