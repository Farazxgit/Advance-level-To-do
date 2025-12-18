'use client';
import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox';
import { useRouter, useSearchParams } from 'next/navigation';
import { useTransition, useRef, useEffect} from 'react';

export default function Priorityfilter() {

    const [isOpen, setisOpen] = useState(false)
    const router = useRouter();
    const searchParams = useSearchParams();
    const dropdownRef = useRef<HTMLDivElement>(null);
    const [isPending, startTransition] = useTransition();

    const priorityParam = searchParams.get("priority");
    const selectedPriorities = priorityParam? priorityParam.split(","):[];

    function handleprioritychange(priority : string){
        const params = new URLSearchParams(searchParams);

        let newPriority : string[] = [];

        if(selectedPriorities.includes(priority)){
            newPriority = selectedPriorities.filter((p)=>p !== priority)
        }else{
            newPriority = [...selectedPriorities, priority]
        }

         if (newPriority.length > 0) {
        params.set("priority", newPriority.join(","));
    } else {
        params.delete("priority");
    }

        startTransition(()=>{
            router.push(`/?${params.toString()}`)
        })
    }

    const priorities = [
        {value:"low", label:"Low"},
        {value:"medium", label:"Medium"},
        {value:"high", label:"High"},
    ]

  return (
    <div className='relative inline-block' ref={dropdownRef}>
        <Button onClick={()=>{setisOpen(!isOpen)}}>
            Priority
        </Button>

        { isOpen && (
            <div className='absolute bg-black text-white border p-2 gap-2 w-56 rounded-md'>
                {priorities.map((option)=>(
                    <div key={option.value} className='flex gap-2 items-center'>
                        <Checkbox id= {option.value}
                        checked = {selectedPriorities.includes(option.value)}
                        onCheckedChange={()=>handleprioritychange(option.value)}
                        />
                        <label htmlFor={option.value}>
                            {option.label}
                        </label>
                        
                    </div>
                ))}
            </div>
        )

        }
    </div>
  )
}
