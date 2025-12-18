import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox';
import { Column } from '@tanstack/react-table';

interface PriorityFilterProps {
    column : Column<any, unknown>
}

export default function PriorityFilter({column}: PriorityFilterProps) {

    const [isOpen, setIsOpen] = useState(false);

    const priorityOptions = [
        {value: "low", label: "Low"},
        {value: "medium", label: "Medium"},
        {value: "high", label: "High"},
    ]

    const filterValue = (column.getFilterValue() as string[] || [])

    function handleprioritychange(priority : string){
        const newPriority = filterValue.includes(priority)?
        filterValue.filter((s)=> s !== priority) :
        [...filterValue, priority]

    
    column.setFilterValue(newPriority.length > 0 ? newPriority : undefined)
    }
  return (
    <div className='relative inline-block'>
      <Button onClick={()=>setIsOpen(!isOpen)}>
        Priority
      </Button>

      {isOpen && (
        <div className='absolute z-10 p-2 bg-black text-white w-56 border rounded-md'>
            {priorityOptions.map((option)=>
                <div key={option.value} className=''>
                    <Checkbox id={option.value}
                    className='mr-2'
                    checked={filterValue.includes(option.value)}
                    onCheckedChange={()=>handleprioritychange(option.value)}
                    />
                    <label htmlFor={option.value}>
                    {option.label}
                    </label>
                </div>
            )}
        </div>
      )}

    </div>
  )
}
