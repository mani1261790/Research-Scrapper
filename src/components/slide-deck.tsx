"use client"

import { useState, useEffect, ReactNode } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from "@/components/ui/button"
import { ChevronRight, ChevronLeft, Maximize2 } from 'lucide-react'

interface SlideDeckProps {
    slides: ReactNode[]
}

export function SlideDeck({ slides }: SlideDeckProps) {
    const [currentSlide, setCurrentSlide] = useState(0)
    const [direction, setDirection] = useState(0)

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'ArrowRight' || e.key === ' ') {
                nextSlide()
            } else if (e.key === 'ArrowLeft') {
                prevSlide()
            }
        }
        window.addEventListener('keydown', handleKeyDown)
        return () => window.removeEventListener('keydown', handleKeyDown)
    }, [currentSlide])

    const nextSlide = () => {
        if (currentSlide < slides.length - 1) {
            setDirection(1)
            setCurrentSlide(prev => prev + 1)
        }
    }

    const prevSlide = () => {
        if (currentSlide > 0) {
            setDirection(-1)
            setCurrentSlide(prev => prev - 1)
        }
    }

    const toggleFullScreen = () => {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen()
        } else {
            if (document.exitFullscreen) {
                document.exitFullscreen()
            }
        }
    }

    const variants = {
        enter: (direction: number) => ({
            x: direction > 0 ? 1000 : -1000,
            opacity: 0,
            scale: 0.95
        }),
        center: {
            zIndex: 1,
            x: 0,
            opacity: 1,
            scale: 1
        },
        exit: (direction: number) => ({
            zIndex: 0,
            x: direction < 0 ? 1000 : -1000,
            opacity: 0,
            scale: 0.95
        })
    }

    return (
        <div className="relative w-full h-screen overflow-hidden bg-black text-white flex flex-col">
            {/* Progress Bar */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gray-800 z-50">
                <motion.div
                    className="h-full bg-primary"
                    initial={{ width: 0 }}
                    animate={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }}
                    transition={{ duration: 0.3 }}
                />
            </div>

            <div className="flex-1 relative flex items-center justify-center p-8 md:p-16">
                <AnimatePresence initial={false} custom={direction} mode="wait">
                    <motion.div
                        key={currentSlide}
                        custom={direction}
                        variants={variants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{
                            x: { type: "spring", stiffness: 300, damping: 30 },
                            opacity: { duration: 0.2 }
                        }}
                        className="absolute w-full max-w-6xl h-full flex flex-col justify-center"
                    >
                        {slides[currentSlide]}
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Controls */}
            <div className="absolute bottom-8 right-8 flex gap-2 z-50">
                <Button variant="ghost" size="icon" onClick={toggleFullScreen} className="text-white/50 hover:text-white hover:bg-white/10" title="Toggle Fullscreen">
                    <Maximize2 className="w-5 h-5" />
                </Button>
                <div className="flex bg-white/10 backdrop-blur-sm rounded-full p-1">
                    <Button variant="ghost" size="icon" onClick={prevSlide} disabled={currentSlide === 0} className="rounded-full text-white hover:bg-white/20">
                        <ChevronLeft className="w-6 h-6" />
                    </Button>
                    <div className="flex items-center px-4 font-mono text-sm text-white/50">
                        {currentSlide + 1} / {slides.length}
                    </div>
                    <Button variant="ghost" size="icon" onClick={nextSlide} disabled={currentSlide === slides.length - 1} className="rounded-full text-white hover:bg-white/20">
                        <ChevronRight className="w-6 h-6" />
                    </Button>
                </div>
            </div>
        </div>
    )
}

export const SlideTitle = ({ children, className }: { children: ReactNode, className?: string }) => (
    <motion.h1
        className={`text-5xl md:text-7xl font-bold tracking-tight mb-8 bg-gradient-to-r from-white to-gray-500 bg-clip-text text-transparent ${className}`}
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
    >
        {children}
    </motion.h1>
)

export const SlideSubtitle = ({ children, className }: { children: ReactNode, className?: string }) => (
    <motion.h2
        className={`text-2xl md:text-3xl text-gray-400 font-light mb-8 ${className}`}
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
    >
        {children}
    </motion.h2>
)

export const SlideList = ({ items }: { items: string[] }) => (
    <ul className="space-y-4">
        {items.map((item, index) => (
            <motion.li
                key={index}
                className="flex items-center text-xl md:text-2xl text-gray-300"
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.4 + (index * 0.1) }}
            >
                <div className="w-2 h-2 bg-primary rounded-full mr-4" />
                {item}
            </motion.li>
        ))}
    </ul>
)
