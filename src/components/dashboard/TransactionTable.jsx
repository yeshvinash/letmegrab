import { useState } from "react";
import { Card, CardTitle } from "../ui/Card";
import { cn } from "../../utils/cn";
import { transactions } from "../../utils/Data";
import { DataTable } from "../ui/DataTable";
import { DatePickerWithRange } from "../ui/DatePickerWithRange";

const statusDots = {
  Completed: "bg-green-300",
  Pending: "bg-yellow-500",
  "On Hold": "bg-red-500",
};

const statusOrder = { Completed: 1, Pending: 2, "On Hold": 3 };

const columns = [
  {
    accessorKey: "name",
    header: "Transactions",
    enableSorting: false,
    cell: ({ row }) => {
      const tx = row.original;
      return (
        <div className="flex items-center gap-3">
          <span
            className={cn(
              "size-8 md:size-9 shrink-0 rounded-full flex items-center justify-center p-2.5",
              tx.iconBg
            )}
          >
            <img src={tx.icon} alt={tx.name} />
          </span>
          <span className="text-xs md:text-sm font-semibold text-blue-500">
            {tx.name}
          </span>
        </div>
      );
    },
  },
  {
    accessorKey: "date",
    header: "Date",
    sortingFn: (rowA, rowB) => {
      const a = new Date(rowA.original.date);
      const b = new Date(rowB.original.date);
      return a - b;
    },
    cell: ({ getValue }) => (
      <span className=" text-xs md:text-sm font-semibold text-blue-500">
        {getValue()}
      </span>
    ),
  },
  {
    accessorKey: "amount",
    header: "Amount",
    sortingFn: (rowA, rowB) => {
      const a = parseFloat(rowA.original.amount.replace(/[$,]/g, ""));
      const b = parseFloat(rowB.original.amount.replace(/[$,]/g, ""));
      return a - b;
    },
    cell: ({ getValue }) => (
      <span className="text-xs md:text-sm font-semibold text-blue-500">
        {getValue()}
      </span>
    ),
  },
  {
    accessorKey: "status",
    header: "Status",
    sortingFn: (rowA, rowB) => {
      return (
        (statusOrder[rowA.original.status] || 0) -
        (statusOrder[rowB.original.status] || 0)
      );
    },
    cell: ({ row }) => {
      const tx = row.original;
      return (
        <span className="inline-flex items-center gap-1.5 md:text-sm text-xs font-semibold text-blue-500">
          <span
            className={cn(
              "p-1 flex items-center justify-center size-4 rounded-full",
              tx.statusDotsBg
            )}
          >
            <span
              className={cn("w-2 h-2 rounded-full", statusDots[tx.status])}
            />
          </span>
          <span>{tx.status}</span>
        </span>
      );
    },
  },
];

const TransactionTable = () => {
  const [dateRange, setDateRange] = useState({
    from: new Date(2022, 0, 1),
    to: new Date(2022, 1, 1),
  });

  return (
    <Card className="h-full !p-0">
      {/* Header */}
      <div className="flex  md:px-6 md:pt-6 pt-4 px-4 flex-row items-center justify-between gap-3 mb-4 md:mb-6">
        <CardTitle className="text-[15px] md:text-md font-semibold text-blue-500">
          Transaction History
        </CardTitle>
        <DatePickerWithRange date={dateRange} onDateChange={setDateRange} />
      </div>

      {/* Data Table */}
      <div className="pb-3">
        <DataTable columns={columns} data={transactions} className="transaction-table custom-scrollbar" />
      </div>
    </Card>
  );
};

export default TransactionTable;
