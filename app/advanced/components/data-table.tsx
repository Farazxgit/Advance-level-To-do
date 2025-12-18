"use client";

import React from 'react'
import { useState, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { useRouter, useSearchParams } from 'next/navigation';
import { DataTableToolbar } from './datatable-toolbar';

import { 
    ColumnDef, 
    flexRender, 
    getCoreRowModel, 
    useReactTable,
    getSortedRowModel,
    SortingState,   // type for sorting

    getFilteredRowModel,
    ColumnFiltersState, // type for filtering

    getPaginationRowModel,
    PaginationState,
    ColumnFilter,    // pagination type 
} from '@tanstack/react-table';

import { 
    Table,
    TableBody, 
    TableCell,
    TableHead, 
    TableHeader, 
    TableRow
 } from '@/components/ui/table';

import StatusFilter from './status-filter';
import PriorityFilter from './priortiy-filter';

interface DataTableProps{
    columns : any
    data : any
}

export function DataTable({columns, data} : DataTableProps) {

    
    const router = useRouter();
    const searchParams = useSearchParams();

    const initialFilters : ColumnFiltersState = [];

    const statusParam = searchParams.get("status");
    if (statusParam) {
        initialFilters.push({id:"status", value: statusParam.split(',') });
    }

    const priorityParam = searchParams.get("priority");
    // console.log("Priority from URL:", priorityParam);
    if (priorityParam){
        initialFilters.push({id:"priority", value: priorityParam.split(',') });
    }

    const searchParam = searchParams.get("search");
    if(searchParam){
        initialFilters.push({id:"title", value : searchParam.split(',') });
    }

    const [sorting, setsorting] = useState<SortingState>([]);
    const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>(initialFilters)
    const [pagination, setPagination] = useState<PaginationState>({
        pageIndex : 0,
        pageSize : 10,
    })

    const table = useReactTable({
        data,
        columns,
        getCoreRowModel : getCoreRowModel(),
        
        // for sorting

        onSortingChange : setsorting,
        getSortedRowModel : getSortedRowModel(),

        // for search filtering 

        onColumnFiltersChange : setColumnFilters,
        getFilteredRowModel : getFilteredRowModel(),

        // for pagination 

        onPaginationChange : setPagination,
        getPaginationRowModel : getPaginationRowModel(),
        
        state : {
            sorting,
            columnFilters,
            pagination,
        },
    });

    useEffect(()=>{
        const params = new URLSearchParams();

        columnFilters.forEach((filter)=>{
            if (Array.isArray(filter.value) && filter.value.length>0){
                params.set(filter.id, filter.value.join(','));
            }else if (filter.value){
                params.set(filter.id === "title"? "search" : filter.id,filter.value as string);
            }
        });
        router.push(`/advanced?${params.toString()}`, {scroll:false})
    }, [columnFilters, router])

//     useEffect(() => {
//     const params = new URLSearchParams();

//     columnFilters.forEach((filter) => {
//         if (Array.isArray(filter.value) && filter.value.length > 0) {
//             params.set(filter.id, filter.value.join(","));
//         } else if (filter.value) {
//             params.set(filter.id === "title" ? "search" : filter.id, filter.value as string);
//         }
//     });

//     router.push(`/advanced?${params.toString()}`, { scroll: false });
// }, [columnFilters, router]);
return (
    
<div>
    <div className='flex items-center py-4 gap-2 '>

        <DataTableToolbar table={table}/>
        <Input
        placeholder='Search titles...' 
        value={(table.getColumn("title")?.getFilterValue() as string) ?? ""}
        onChange={(event)=>(
            table.getColumn("title")?.setFilterValue(event.target.value)
        )}
        className="max-w-sm"
        />
        <StatusFilter column = {table.getColumn("status")!} />
        <PriorityFilter column={table.getColumn("priority")!} />
    </div>

    <div className="rounded-md border ">
    {/* <div className='border rounded-md'> */}
        <Table className='w-full table-fixed'>
            <TableHeader>
                {table.getHeaderGroups().map((headerGroup)=>(
                    <TableRow key={headerGroup.id}>
                        {headerGroup.headers.map((header)=>(
                            <TableHead key={header.id}
                            onClick={header.column.getToggleSortingHandler()}
                            className='cursor-pointer select-none'
                            style={{ width: header.getSize() }}
                            >
                                <div className='flex items-center gap-2'>
                                {flexRender(
                                    header.column.columnDef.header,
                                    header.getContext()
                                )}
                                {header.column.getIsSorted() === "asc" && <span>↑</span>}
                                {header.column.getIsSorted() === "desc" && <span>↓</span>}
                                </div>
                            </TableHead>
                        ))}
                    </TableRow>
                ))}
              
            </TableHeader>
            <TableBody>
                {table.getRowModel().rows?.length ? (
                    table.getRowModel().rows.map((row)=>(
                        <TableRow key={row.id}>
                            {row.getVisibleCells().map((cell)=>(
                                <TableCell key={cell.id}>
                                    {flexRender(
                                        cell.column.columnDef.cell,
                                        cell.getContext(),
                                    )}
                                </TableCell>
                            ))}
                        </TableRow>
                    ))
                    ) : (
                         <TableRow>
                            <TableCell colSpan={columns.length} className="h-24 text-center">
                            No results.
                        </TableCell>
                        </TableRow>
                      )}
            </TableBody>
        </Table>
    </div>

    <div className='flex justify-end items-center py-4 space-x-2'>
        <Button
        variant="outline"
        className='text-sm'
        onClick={()=>table.previousPage()}
        disabled={!table.getCanPreviousPage()}
        >
            Previous
        </Button>
        <div>Page {table.getState().pagination.pageIndex+1} of {" "} {table.getPageCount()} </div>
        <Button
        className='text-sm'
        variant="outline"
        onClick={()=>table.nextPage()}
        disabled={!table.getCanNextPage()}
        >Next</Button>
    </div>
</div>
  )
}

















// "use client";

// import {
//   ColumnDef,
//   flexRender,
//   getCoreRowModel,
//   useReactTable,
// } from "@tanstack/react-table";

// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from "@/components/ui/table";

// interface DataTableProps<TData, TValue> {
//   columns: ColumnDef<TData, TValue>[];
//   data: TData[];
// }

// export function DataTable<TData, TValue>({
//   columns,
//   data,
// }: DataTableProps<TData, TValue>) {
//   const table = useReactTable({
//     data,
//     columns,
//     getCoreRowModel: getCoreRowModel(),
//   });

//   return (
//     <div className="rounded-md border">
//       <Table>
//         <TableHeader>
//           {table.getHeaderGroups().map((headerGroup) => (
//             <TableRow key={headerGroup.id}>
//               {headerGroup.headers.map((header) => {
//                 return (
//                   <TableHead key={header.id}>
//                     {header.isPlaceholder
//                       ? null
//                       : flexRender(
//                           header.column.columnDef.header,
//                           header.getContext()
//                         )}
//                   </TableHead>
//                 );
//               })}
//             </TableRow>
//           ))}
//         </TableHeader>
//         <TableBody>
//           {table.getRowModel().rows?.length ? (
//             table.getRowModel().rows.map((row) => (
//               <TableRow
//                 key={row.id}
//                 data-state={row.getIsSelected() && "selected"}
//               >
//                 {row.getVisibleCells().map((cell) => (
//                   <TableCell key={cell.id}>
//                     {flexRender(cell.column.columnDef.cell, cell.getContext())}
//                   </TableCell>
//                 ))}
//               </TableRow>
//             ))
//           ) : (
//             <TableRow>
//               <TableCell colSpan={columns.length} className="h-24 text-center">
//                 No results.
//               </TableCell>
//             </TableRow>
//           )}
//         </TableBody>
//       </Table>
//     </div>
//   );
// }