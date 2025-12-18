import React from 'react'
import { Button } from '@/components/ui/button'
import { Table } from '@tanstack/react-table'
import { X } from 'lucide-react'
import { useState, useEffect } from 'react'
import { DataTableFilterRow } from './datatable-filter-row'

interface DataTableFilterPanelProps<TData>{
    table : Table<TData>
    onClose : ()=> void
}

interface FilterRowData {
    id : string,
    property : string,
    operator : string,
    value : string | string [],
}

export function DataTableFilterPanel<TData>({table, onClose}: DataTableFilterPanelProps<TData>) {

    const [filterRows, setfilterRows] = useState<FilterRowData[]>([{
        id :"filter-1", property : "", operator: "", value: ""
    }])

    function handleAddfilter(){
        const newFilter  : FilterRowData = {
            id : `filter-${Date.now()}`,
            property : "",
            operator : "",
            value : "",
        };
        setfilterRows([...filterRows, newFilter])
    }

     function handleRemoveFilter(id:string){
        setfilterRows(filterRows.filter((row) => row.id  !== id))
    }

    function handleUpdateFilter(id: string, updates: Partial<FilterRowData>) {
    setfilterRows(filterRows.map((row) => 
      row.id === id ? { ...row, ...updates } : row
    ));
}
    // Apply filters to table
function applyFilters() {
    console.log("ALL filterRows:", filterRows);
  const validFilters = filterRows.filter(
    (row) => row.property && row.operator && row.value
  );
  console.log("Valid filters:", validFilters);
  table.resetColumnFilters();

  // Apply each filter
  validFilters.forEach((filter) => {
    const column = table.getColumn(filter.property);
    if (column) {
      column.setFilterValue({
        operator: filter.operator,
        value: filter.value
      });
    }
  });
}
 useEffect(() => {
    applyFilters();
  }, [filterRows]);

  return (
    <div className='absolute left-0 top-full z-10 mt-2 w-150 rounded-md border p-4 shadow-md bg-black text-white'>
        <div className='flex items-center justify-between border-b pb-3'>
            <h3 className='text-sm font-semibold'>Filters</h3>
            <Button className='text-white' onClick={onClose}>
                <X className='w-2 h-2'/>
            </Button>
        </div>

       <div className="space-y-3 py-4">
        {filterRows.map((row, index) => (
          <div key={row.id}>
            {index === 0 ? (
              <p className="mb-2 text-xs text-white font-bold">Where</p>
            ): <p className="mb-2 text-xs text-white font-bold">And</p>}
            <DataTableFilterRow 
            data={row}
            onRemove={() => handleRemoveFilter(row.id)}
            onUpdate = {(updates)=>handleUpdateFilter(row.id, updates)} />
          </div>
        ))}
      </div>

        <div className='flex items-center gap-2 border-t pt-3'>
        <Button className=' hover:bg-white hover:text-black'
        onClick={handleAddfilter}>Add filter</Button>
        <Button
        onClick={() => {
    setfilterRows([{ id: "filter-1", property: "", operator: "", value: "" }]);
    table.resetColumnFilters();
  }}>Reset</Button>
        </div>

    </div>
  )
}
