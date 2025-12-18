"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useTransition } from "react";
import { useEffect, useState, useRef } from "react";

export default function Search() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const [searchTerm, setSearchTerm] =  useState(searchParams.get("search") || ""
);;

  useEffect(()=>{

    const currentSearch = searchParams.get("search") || "";
      
      // Only navigate if search term actually changed
      if (searchTerm === currentSearch) {
        return; // No change, don't navigate
      }
    const timer = setTimeout(() => {
        const params = new URLSearchParams(searchParams);
    
    if (searchTerm) {
      params.set("search", searchTerm);
    } else {
      params.delete("search");
    }

    startTransition(() => {
      router.push(`/?${params.toString()}`);
    });
    },500)

  return() => clearTimeout(timer);
  },[searchTerm, router, searchParams]);

  
  return (
    <div className="mb-4">
      <input
        type="text"
        placeholder="Search tasks..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full max-w-sm px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
      />
      {isPending && <span className="ml-2 text-sm text-gray-500">Searching...</span>}
    </div>
  );
}