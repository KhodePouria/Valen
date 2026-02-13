'use client'
import React, { useState } from 'react'
import CatAnimation from './animation'

function Main() {
    const [state, setState] = useState(false)
    return (
        <div className='h-full w-full flex items-center justify-center' onClick={() => setState(true)}>
            {!state && <h2 className='text-xl'>
                Tap anywhere to start
            </h2>}
            {state && <CatAnimation />}
        </div>
    )
}

export default Main
