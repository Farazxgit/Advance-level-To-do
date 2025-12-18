'use client';
import React, { startTransition, useState, useRef, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation';

import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox';

export default function Statusfilter() {

    const router = useRouter();
    const searchParams = useSearchParams();

    const statusParam = searchParams.get("status")
    const selectedStatuses = statusParam ? statusParam.split(",") : [];
     const [isOpen, setisOpen] = useState(false)
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setisOpen(false);
            }
        }

        // Add event listener when dropdown is open
        if (isOpen) {
            document.addEventListener("mousedown", handleClickOutside);
        }

        // Cleanup
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [isOpen]);
    function handleStatusChange(status : string){
    
        const params = new URLSearchParams(searchParams)
        
        let newStatuses: string[] = [];

        if (selectedStatuses.includes(status)) {
            
            newStatuses = selectedStatuses.filter((s) => s !== status);
        } else {
            newStatuses = [...selectedStatuses, status];
        }

        if (newStatuses.length > 0) {    
            params.set("status", newStatuses.join(","));
        } else {
            params.delete("status");
        }
        startTransition(()=>{
            router.push(`/?${params.toString()}`)
        })

    }

   

    const statusOption = [
        
        {value:"todo", label:"To-Do"},
        {value:"in-progress", label:"InProgress"},
        {value:"done", label:"Done",}
        ]


  return (
    <div className='relative inline-block' ref={dropdownRef}>
      <Button onClick={()=>setisOpen(!isOpen)}
      className='hover:transition-opacity'>
        Status
         {selectedStatuses.length > 0 && (
                    <span className='ml-2 px-1.5 py-0.5 text-xs bg-white text-black rounded'>
                        {selectedStatuses.length}
                    </span>
         )}
      </Button>

      {isOpen && (
        <div className='absolute border w-56 rounded-lg p-2 gap-2 bg-black text-white flex flex-col shadow-lg'>
            <div>
                {statusOption.map((option)=>(
                    <div key={option.value} className='flex items-center gap-2'>
                        <Checkbox id={option.value}
                        checked={selectedStatuses.includes(option.value)}
                        onCheckedChange={() => handleStatusChange(option.value)}  
                        />
                        <label htmlFor='option.value'>
                            {option.label}
                        </label>
                    </div>
                ))}
            </div>
            
        </div>
      )}
    </div>
  )
}
