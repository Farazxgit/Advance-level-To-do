"use client";

import React from 'react'
import { ColumnDef } from '@tanstack/react-table';
import { Task as PrismaTask } from '@prisma/client';
export type Task = PrismaTask;
// {
//     id: number,
//     title : string,
//     status : string,
//     priority : string,
//     label : string | null,
//     esthours : number | null,
//     createdAt : Date,
// }

export const columns : ColumnDef<Task>[] = [
    {
        accessorKey: "id",
        header: "Task",
        enableSorting : true,
        size : 20,
        cell: ({ row }) => {
        return <div>{row.index + 1}</div>;
        },
    },
    {
        accessorKey: "title",
        header: "Title",
        enableSorting : true,
        size: 80,

            filterFn: (row, id, filterValue) => {
      if (!filterValue) return true;
      
      const rowValue = (row.getValue(id) as string).toLowerCase();
      const { operator, value } = filterValue as { operator: string; value: string };
      
      if (!value) return true;
      
      const searchValue = value.toLowerCase();
      
      if (operator === "contains") {
        return rowValue.includes(searchValue);
      }
      
      return true;
    },

    },
    {
        accessorKey: "status",
        header: "Status",
        enableSorting : true,
        size : 80,
        filterFn: (row, id, filterValue) => {
           const rowValue = row.getValue(id) as string;
      const { operator, value } = filterValue as { operator: string; value: string[] };
      
      if (!value || value.length === 0) return true;
      
      if (operator === "is") {
        return value.includes(rowValue);
      } else if (operator === "isNot") {
        return !value.includes(rowValue);
      }
      
      return true;
    },
    },
    {
        accessorKey: "priority",
        header: "Priority",
        enableSorting : true,
        size : 80,
        filterFn : (row, id, filterValue)=>{
               const rowValue = row.getValue(id) as string;
      const { operator, value } = filterValue as { operator: string; value: string[] };
      
      if (!value || value.length === 0) return true;
      
      if (operator === "is") {
        return value.includes(rowValue);
      } else if (operator === "isNot") {
        return !value.includes(rowValue);
      }
      
      return true;
        }
    },
    {
        accessorKey: "esthours",
        header: "Est.Hours",
        enableSorting : true,
        size : 50,
    },
    {
        accessorKey: "createdAt",
        header: "Created At",
        enableSorting : true,
        size : 50,
        cell : ({row}) => {
            const date = new Date(row.getValue("createdAt"));
            return date.toLocaleDateString();
        },
    },
]
// export default function columns() {
//   return (
//     <div>
      
//     </div>
//   )
// }
