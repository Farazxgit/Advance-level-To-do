'use client';
import React, { useState } from 'react'
import { ThemeProvider, useTheme } from 'next-themes'
import { Sun } from 'lucide-react'
import { Moon } from 'lucide-react'
import { Button } from '@/components/ui/button'
export function Themetoggle() {

    const {theme, setTheme} =  useTheme()
  return (
    <>    
    <Button onClick={()=> setTheme("light")}><Sun></Sun></Button>
    <Button onClick={()=> setTheme("dark")}><Moon></Moon></Button>
        {/* {theme === 'dark' ?
        (
        <Button
            onClick={()=> setTheme("light")}><Sun></Sun></Button>    
        ):(
        <Button onClick={()=> setTheme("dark")}><Moon className='h-5 w-5'></Moon></Button>
        )
    } */}
    </>
  )
}
