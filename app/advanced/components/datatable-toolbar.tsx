"use client";
import React from 'react'
import { Table } from '@tanstack/react-table'
import { Button } from '@/components/ui/button';
import { DataTableFilterButton } from './datatable-filter-button'
import { DataTableFilterPanel } from './datatable-filter-panel';
import { useState } from 'react';

interface DataTableToolbarProps<TData> {
    table : Table<TData>;
}

export function DataTableToolbar<TData>({table} : DataTableToolbarProps<TData>){

    const [isOpen, setIsOpen] = useState(false);

    const columnFilters = table.getState().columnFilters;
    const filterCount = columnFilters.length;

  return (
    <div className='flex items-center justify-between py-2'>
        <div className='relative'>
        <DataTableFilterButton filterCount={filterCount} 
        onClick={()=>setIsOpen(!isOpen)}
        />
        {isOpen && ( <DataTableFilterPanel table={table} 
        onClose={()=> setIsOpen(!isOpen)}/>
        
        )}
        </div>
    </div>
  )
}
