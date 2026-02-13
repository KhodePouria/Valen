'use client'
import React, { useState, useEffect } from 'react'
import CatAnimation from './animation'

function Main() {
    const [state, setState] = useState(false)
    const [loading, setLoading] = useState(true)
    const [loadProgress, setLoadProgress] = useState(0)

    useEffect(() => {
        const imageSources = [
            '/banana-cat.gif',
            '/banana-cat.png',
            '/chocolat.png',
            '/eat-static.gif',
            '/funny-jump.gif',
            '/hehe.jpg',
            '/silly1.png',
            '/silly2.gif',
            '/text-box.png'
        ]

        let loadedCount = 0
        const totalImages = imageSources.length

        const preloadImages = imageSources.map(src => {
            return new Promise((resolve, reject) => {
                const img = new Image()
                img.onload = () => {
                    loadedCount++
                    setLoadProgress(Math.round((loadedCount / totalImages) * 100))
                    resolve(src)
                }
                img.onerror = () => {
                    loadedCount++
                    setLoadProgress(Math.round((loadedCount / totalImages) * 100))
                    resolve(src) // Still resolve even on error to not block loading
                }
                img.src = src
            })
        })

        Promise.all(preloadImages).then(() => {
            setTimeout(() => setLoading(false), 500) // Small delay for smooth transition
        })
    }, [])

    if (loading) {
        return (
            <div style={{
                height: '100%',
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '20px'
            }}>
                <h2 style={{ fontSize: '24px', fontWeight: 'bold' }}>Loading...</h2>
                <div style={{
                    width: '200px',
                    height: '10px',
                    backgroundColor: '#e0e0e0',
                    borderRadius: '10px',
                    overflow: 'hidden'
                }}>
                    <div style={{
                        width: `${loadProgress}%`,
                        height: '100%',
                        backgroundColor: '#4ade80',
                        transition: 'width 0.3s ease',
                        borderRadius: '10px'
                    }} />
                </div>
                <p style={{ fontSize: '16px', color: '#666' }}>{loadProgress}%</p>
            </div>
        )
    }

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
