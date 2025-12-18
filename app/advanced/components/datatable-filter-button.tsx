"use client";
import React from 'react'
import { Button } from '@/components/ui/button'

interface DataTableFilterButtonProps {
    filterCount : number
    onClick : () => void

}

export function DataTableFilterButton({filterCount, onClick} : DataTableFilterButtonProps) {
  return (
    <Button 
    onClick={onClick}>
        Filter
        {filterCount > 0 && ( 
            <span className='bg-black text-white'>
                {filterCount}
            </span> )}
            
    </Button>
  )  
}
