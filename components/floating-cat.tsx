"use client"

import { useState, useRef } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"

export function FloatingCat() {
  const [isAnimating, setIsAnimating] = useState(false)
  const [hearts, setHearts] = useState<Array<{ id: number; x: number; y: number }>>([])
  const audioRef = useRef<HTMLAudioElement>(null)

  const handlePlay = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0
      audioRef.current.play()
    }
    setIsAnimating(true)
    setTimeout(() => setIsAnimating(false), 800)

    // Add 8 hearts that blast outward in different directions
    const timestamp = Date.now()
    const angles = [0, 45, 90, 135, 180, 225, 270, 315] // 8 directions
    const newHearts = angles.map((angle, i) => ({
      id: timestamp + i,
      x: Math.cos((angle * Math.PI) / 180) * 100, // Convert to radians
      y: Math.sin((angle * Math.PI) / 180) * 100
    }))
    setHearts((prev) => [...prev, ...newHearts])

    // Remove hearts after animation
    setTimeout(() => {
      setHearts((prev) => prev.filter((heart) =>
        !newHearts.some((h) => h.id === heart.id)
      ))
    }, 1500)
  }

  return (
    <>
      <audio ref={audioRef} src="/meow.mp3" preload="auto" />

      {/* Floating Hearts */}
      <AnimatePresence mode="popLayout">
        {hearts.map((heart) => (
          <motion.div
            key={heart.id}
            initial={{
              opacity: 1,
              scale: 0,
              x: 0,
              y: 0
            }}
            animate={{
              opacity: [1, 1, 0],
              scale: [0, 1, 0.8],
              x: heart.x,
              y: heart.y
            }}
            exit={{ opacity: 0 }}
            transition={{
              duration: 1.5,
              ease: [0.34, 1.56, 0.64, 1]
            }}
            className="fixed bottom-20 right-12 z-[999] pointer-events-none"
            style={{ fontSize: '24px' }}
          >
            ❤️
          </motion.div>
        ))}
      </AnimatePresence>

      <motion.div
        className="fixed bottom-6 right-6 z-50 flex flex-col items-center gap-3 cursor-pointer group"
        onClick={handlePlay}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.9 }}
        animate={
          isAnimating
            ? {
                scale: [1, 1.3, 0.9, 1.2, 1],
                rotate: [0, -15, 15, -10, 10, -5, 5, 0],
                x: [0, -5, 5, -3, 3, 0],
                y: [0, -5, 5, -3, 3, 0],
              }
            : {}
        }
        transition={
          isAnimating
            ? {
                duration: 0.8,
                ease: "easeInOut",
              }
            : {}
        }
      >
        <div className="relative">
          <div className="absolute inset-0 bg-blue-500/20 dark:bg-blue-400/20 rounded-full blur-2xl scale-125 group-hover:bg-blue-500/30 dark:group-hover:bg-blue-400/30 transition-all duration-300" />
          <Image
            src="/images/cat.png"
            alt="Play with me!"
            width={100}
            height={100}
            className="w-20 h-20 md:w-24 md:h-24 relative drop-shadow-2xl"
          />
        </div>
        <div className="bg-white/95 dark:bg-black/95 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg border border-gray-200 dark:border-gray-800 group-hover:border-blue-500 dark:group-hover:border-blue-400 transition-all duration-300">
          <span className="text-xs font-semibold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400">
            Meow
          </span>
        </div>
      </motion.div>
    </>
  )
}
