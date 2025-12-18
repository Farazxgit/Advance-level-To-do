"use client";
import React from 'react'
import { useState } from 'react';
import { Column } from '@tanstack/react-table'
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';

interface StatusFilterProps{
    column : Column<any, unknown>;
} 
export default function StatusFilter({column} : StatusFilterProps) {

    const [isOpen, setisOpen] = useState(false);

    const statusOptions = [
        {value: "todo", label:"To-Do"},
        {value: "in-progress", label:"In Progress"},
        {value: "done", label:"Done"},
    ]

    const filterValue = (column.getFilterValue() as string[] || [])

    function handlestatusfilter(status : string){
      const newStatus = filterValue.includes(status)?
        filterValue.filter((s) => s!== status):
        [...filterValue, status];

        column.setFilterValue(newStatus.length>0? newStatus : undefined)
    }
  return (
    <div className=' relative inline-block'>
      <Button onClick={()=>(setisOpen(!isOpen))}>
        Status
      </Button>

      {isOpen && (
        <div className='absolute bg-black text-white p-2 w-56 z-10 rounded-md border' >
            {statusOptions.map((option)=>(
                <div key={option.value} className='flex items-center gap-2 '>
                    <Checkbox id={option.value} 
                    className="data-[state=checked]:bg-white data-[state=checked]:text-black"
                    checked={filterValue.includes(option.value)}
                    onCheckedChange={()=>handlestatusfilter(option.value)}
                    />
                    <label htmlFor={option.value} className='cursor-pointer'>
                        {option.label}
                    </label>
                </div>
            ))}
        </div>
      )}
    </div>
  )
}
