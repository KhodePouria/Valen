"use client"
import { motion, scale } from "framer-motion"
import Image from "next/image"
import { useState, useEffect, useRef } from "react"
import { Confetti, ConfettiRef } from "@/components/ui/confetti"
import confetti from "canvas-confetti"

export default function CatAnimation() {
    const [step, setStep] = useState(0)
    const [noButtonSize, setNoButtonSize] = useState(1)
    const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 })
    const confettiRef = useRef<ConfettiRef>(null)
    const size = {
        width: 128,
        height: 128
    }
    const text = "Hiiiii Melika, Welcome to your website :D"
    const text2 = "I'm Pouria, Sooooo happy to see you here"

    const text3 = "''I can see You are smiling, You have such a pretty smile :D''"
    const text4 = "I just want to ask you a question"
    const text5 = "Will You Be My Valentine?"
    const handleNext = () => {
        setStep((prev) => prev + 1)
    }

    const handleNoClick = (e: React.MouseEvent) => {
        e.stopPropagation()
        const newSize = Math.max(noButtonSize - 0.15, 0.1)
        setNoButtonSize(newSize)
        setNoButtonPosition({
            x: Math.random() * 80 - 40,
            y: Math.random() * 80 - 40
        })
    }

    const handleYesClick = async (e: React.MouseEvent) => {
        e.stopPropagation()

        // Trigger confetti explosion
        const duration = 3 * 1000
        const animationEnd = Date.now() + duration
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 }

        const randomInRange = (min: number, max: number) => {
            return Math.random() * (max - min) + min
        }

        const interval = window.setInterval(() => {
            const timeLeft = animationEnd - Date.now()

            if (timeLeft <= 0) {
                return clearInterval(interval)
            }

            const particleCount = 50 * (timeLeft / duration)
            confetti({
                ...defaults,
                particleCount,
                origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
            })
            confetti({
                ...defaults,
                particleCount,
                origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
            })
        }, 250)

        handleNext()
    }
    return (
        <div className="relative min-h-screen w-full bg-white overflow-hidden" onClick={handleNext}>

            {step === 0 && (
                <motion.img
                    src="/banana-cat.gif"
                    alt="banana cat"
                    initial={{ x: "100vw", y: "50vh" }}
                    animate={{ x: "50vw" }}
                    transition={{ duration: 3, ease: "linear" }}
                    onAnimationComplete={handleNext}
                />
            )}
            {step === 1 && (
                <>
                    <motion.img
                        src="/banana-cat.png"
                        alt="banana cat"
                        initial={{ x: "50vw", y: "50vh" }}
                    />

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1 }}
                    >
                        <p className="text-center text-sm sm:text-lg md:text-lg lg:text-xl text-black">
                            {text.split("").map((char, index) => (
                                <motion.span
                                    key={index}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: index * 0.05 }}
                                    style={{ fontSize: '24px', left: "80vw" }}                                >
                                    {char}
                                </motion.span>
                            ))}
                        </p>
                    </motion.div>
                </>
            )}

            {step === 2 && (
                <div >
                    <motion.img
                        src="/banana-cat.png"
                        alt="banana-cat"

                        initial={{ x: "50vw", y: "50vh" }}
                    />

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}

                        transition={{ duration: 1 }}
                    >
                        <p className="text-center text-sm sm:text-lg md:text-lg lg:text-xl text-black">
                            {text2.split("").map((char, index) => (
                                <motion.span
                                    key={index}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: index * 0.05 }}
                                    style={{ fontSize: '24px', left: "80vw" }}                                >
                                    {char}
                                </motion.span>
                            ))}
                        </p>
                    </motion.div>
                </div>
            )}
            {step === 3 && (
                <div >
                    <motion.img
                        src="/funny-jump.gif"
                        alt="banana-cat"
                        style={{ height: 256 }}

                        initial={{ x: "50vw", y: "50vh" }}
                    />


                    <p className="text-center font-[24px] text-sm sm:text-lg md:text-lg lg:text-xl text-black">
                        <span style={{ fontSize: '24px', left: "80vw" }}>
                            {text2}
                        </span>
                    </p>
                </div>
            )}
            {step === 4 && (
                <div >
                    <motion.img
                        src="/banana-cat.png"
                        alt="banana-cat"

                        initial={{ x: "50vw", y: "50vh" }}
                    />

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}

                        transition={{ duration: 1 }}
                    >
                        <p className="text-center text-sm sm:text-lg md:text-lg lg:text-xl text-black">
                            {text3.split("").map((char, index) => (
                                <motion.span
                                    key={index}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: index * 0.05 }}
                                    style={{ fontSize: '24px', left: "80vw" }}                                >
                                    {char}
                                </motion.span>
                            ))}
                        </p>
                    </motion.div>
                </div>
            )}
            {step === 5 && (
                <div >
                    <motion.img
                        src="/hehe.jpg"
                        alt="banana-cat"
                        style={{ height: 126 }}

                        initial={{ x: "50vw", y: "50vh" }}
                    />


                    <p className="text-center font-[24px] text-sm sm:text-lg md:text-lg lg:text-xl text-black">
                        <span style={{ fontSize: '24px', left: "80vw" }}>
                            {text3}
                        </span>
                    </p>
                </div>
            )}
            {step === 6 && (
                <div >
                    <motion.img
                        src="/banana-cat.gif"
                        alt="banana cat"
                        initial={{ x: "50vw", y: "50vh" }}
                        animate={{ x: "-10vw" }}
                        onAnimationComplete={handleNext}

                        transition={{ duration: 3, ease: "linear" }}
                    />


                </div>
            )}
            {step === 7 && (
                <>
                    <motion.img
                        src="/banana-cat.png"
                        alt="banana cat"
                        style={{ scaleX: -1 }}
                        initial={{ x: "-10vw", y: "50vh" }}
                    />

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1 }}
                    >
                        <p className="text-center text-sm sm:text-lg md:text-lg lg:text-xl text-black">
                            {text4.split("").map((char, index) => (
                                <motion.span
                                    key={index}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: index * 0.05 }}
                                    style={{ fontSize: '24px', left: "80vw" }}                                >
                                    {char}
                                </motion.span>
                            ))}
                        </p>
                    </motion.div>
                </>
            )}
            {step === 8 && (
                <>
                    <motion.img
                        src="/banana-cat.gif"
                        alt="banana cat"
                        style={{ scaleX: -1 }}
                        initial={{ x: "-10vw", y: "50vh" }}
                        animate={{ x: "20vw", scale: 1.5 }}
                        onAnimationComplete={handleNext}

                        transition={{ duration: 3, ease: "linear" }}
                    />

                    <p className="text-center font-[24px] text-sm sm:text-lg md:text-lg lg:text-xl text-black">
                        <span style={{ fontSize: '24px', left: "80vw" }}>
                            {text4}
                        </span>
                    </p>
                </>
            )}
            {step === 9 && (
                <>
                    <motion.img
                        src="/banana-cat.png"
                        alt="banana cat"
                        style={{ scaleX: -1, scale: 1.5 }}
                        initial={{ x: "20vw", y: "50vh" }}
                        onAnimationComplete={handleNext}

                        transition={{ duration: 3, ease: "linear" }}
                    />

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1 }}
                    >
                        <p className="text-center text-sm sm:text-lg md:text-lg lg:text-xl text-black">
                            {text5.split("").map((char, index) => (
                                <motion.span
                                    key={index}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: index * 0.05 }}
                                    style={{ fontSize: '24px', left: "80vw" }}                                >
                                    {char}
                                </motion.span>
                            ))}
                        </p>
                    </motion.div>
                </>
            )}
            {step === 10 && (
                <>
                    <motion.img
                        src="/banana-cat.png"
                        alt="banana cat"
                        style={{ scaleX: -1, scale: 1.5 }}
                        initial={{ x: "20vw", y: "50vh" }}
                        transition={{ duration: 3, ease: "linear" }}
                    />

                    <div className="fixed top-2/6 left-1/2 -translate-x-1/2 -translate-y-5/6 flex flex-col  gap-8">
                        <p className="text-center text-xl md:text-3xl w-full mb-8" style={{ fontSize: '24px', left: "80vw" }}>
                            {text5}
                        </p>

                        <div style={{ display: 'flex', gap: '32px', alignItems: 'center', justifyContent: 'center' }}>
                            <motion.button
                                onClick={handleYesClick}
                                style={{
                                    padding: '20px 40px',
                                    background: 'linear-gradient(to right, #4ade80, #10b981)',
                                    color: 'white',
                                    fontSize: '24px',
                                    fontWeight: 'bold',
                                    borderRadius: '16px',
                                    border: '2px solid #86efac',
                                    cursor: 'pointer',
                                    boxShadow: '0 10px 40px rgba(34, 197, 94, 0.4), 0 0 20px rgba(34, 197, 94, 0.2)',
                                }}
                                whileHover={{ scale: 1.1, y: -5 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                Yes!💕
                            </motion.button>

                            <motion.button
                                onClick={handleNoClick}
                                style={{
                                    padding: '20px 40px',
                                    background: 'linear-gradient(to right, #f87171, #f43f5e)',
                                    color: 'white',
                                    fontSize: '24px',
                                    fontWeight: 'bold',
                                    borderRadius: '16px',
                                    border: '2px solid #fca5a5',
                                    cursor: 'pointer',
                                    boxShadow: '0 10px 40px rgba(239, 68, 68, 0.4), 0 0 20px rgba(239, 68, 68, 0.2)',
                                }}
                                animate={{
                                    x: noButtonPosition.x,
                                    y: noButtonPosition.y,
                                    scale: noButtonSize
                                }}
                                transition={{ duration: 0.3 }}
                                whileHover={{ scale: noButtonSize * 1.1, y: -5 }}
                                whileTap={{ scale: noButtonSize * 0.95 }}
                            >
                                No
                            </motion.button>
                        </div>
                    </div>
                </>
            )}
            {step === 11 && (
                <>
                    <Confetti
                        ref={confettiRef}
                        className="absolute left-0 top-0 z-0 size-full"
                        manualstart={false}
                        options={{
                            particleCount: 100,
                            spread: 70,
                            origin: { y: 0.6 }
                        }}
                    />

                    <motion.div
                        className="fixed top-1/4 left-1/2 -translate-x-1/2 z-10"
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                    >
                        <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-red-500 via-yellow-500 via-green-500 via-blue-500 to-purple-500 bg-clip-text text-transparent animate-pulse">
                            Hoorayyyyyyyyy! 🎉
                        </h1>
                    </motion.div>

                    <motion.img
                        src="/funny-jump.gif"
                        alt="banana cat"
                        className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
                        style={{ scale: 1.5 }}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1.5, rotate: [0, 5, -5, 0] }}
                        transition={{
                            opacity: { duration: 0.5 },
                            scale: { duration: 0.5 },
                            rotate: { duration: 0.5, repeat: Infinity, repeatDelay: 0.5 }
                        }}
                    />
                </>
            )}
        </div>
    )
}
