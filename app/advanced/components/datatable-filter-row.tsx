"use client";
import React from 'react'
import { Column } from '@tanstack/react-table'
import { Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import { 
    Select, 
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
 } from '@/components/ui/select'

 interface FilterRowData {
  id: string;
  property: string;
  operator: string;
  value: string | string[];
}

interface DataTableFilterRow{
    onRemove : () => void
    data : FilterRowData
    onUpdate : (updates: Partial<FilterRowData>) => void;
}

export function DataTableFilterRow({onRemove, data, onUpdate} : DataTableFilterRow) {
  return (
    <div className='flex items-center gap-2 w-140'>

        {/* Property Selector */}
      <Select
      value={data.property}
      onValueChange={(value)=>onUpdate({property:value})}
      >
        <SelectTrigger className = 'w-[130px]'>
            <SelectValue placeholder="Select column"></SelectValue>
        </SelectTrigger>

        <SelectContent>
            <SelectItem value='title'>Title</SelectItem>
            <SelectItem value='status'>Status</SelectItem>
            <SelectItem value='priority'>Priority</SelectItem>
        </SelectContent>

      </Select>

      {/* {operator selector} */}

        <Select value={data.operator}
      onValueChange={(value)=>onUpdate({operator:value})}>
            <SelectTrigger>
                <SelectValue placeholder='Select operator'></SelectValue>
            </SelectTrigger>

            <SelectContent>
                <SelectItem value = 'contains'>Contains</SelectItem>
                <SelectItem value = 'is'>is</SelectItem>
                <SelectItem value = 'isNot'>is not</SelectItem>
            </SelectContent>
        </Select>

       {/* Value Input - Dynamic */}
{/* Value Input - Dynamic */}
<div className="flex-1">
  {!data.property ? (
    <div className="rounded-md border px-3 py-2 text-sm text-muted-foreground">
      Select column first
    </div>
  ) : data.property === "title" ? (
    <input
      type="text"
      value={data.value as string}
      onChange={(e) => onUpdate({ value: e.target.value })}
      placeholder="Enter text..."
      className="w-full rounded-md border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
    />
  ) : (
    <Popover>
      <PopoverTrigger asChild>
        <Button className="w-full justify-start text-left font-normal">
            {(() => {
                const values = (data.value as string[]) || [];
                if (values.length === 0) return "Select options...";
                if (values.length <= 2) {
                return values.map(v => v.charAt(0).toUpperCase() + v.slice(1)).join(", ");
                }
                return `${values.length} selected`;
            })()}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-60" align="start">
        <div className="space-y-2">
          {(data.property === "status" 
            ? ["todo", "in-progress", "done"]
            : ["low", "medium", "high"]
          ).map((option) => (
            <label key={option} className="flex items-center gap-2 cursor-pointer hover:bg-accent p-2 rounded">
              <input
                type="checkbox"
                checked={(data.value as string[]).includes(option)}
                onChange={(e) => {
                  const currentValues = (data.value as string[]) || [];
                  const newValues = e.target.checked
                    ? [...currentValues, option]
                    : currentValues.filter((v) => v !== option);
                  onUpdate({ value: newValues });
                }}
                className="cursor-pointer"
              />
              <span className="capitalize text-sm">{option}</span>
            </label>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  )}
</div>

        <Button onClick={onRemove}>
            <Trash2 className='w-2 h-2' /> 
        </Button>

    </div>
  )
}
