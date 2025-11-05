"use client"

import { useState, useRef } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"

export function FloatingCat() {
  const [isAnimating, setIsAnimating] = useState(false)
  const [hearts, setHearts] = useState<number[]>([])
  const audioRef = useRef<HTMLAudioElement>(null)

  const handlePlay = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0
      audioRef.current.play()
    }
    setIsAnimating(true)
    setTimeout(() => setIsAnimating(false), 800)

    // Add hearts
    const heartId = Date.now()
    setHearts((prev) => [...prev, heartId, heartId + 1, heartId + 2])
    setTimeout(() => {
      setHearts((prev) => prev.filter((id) => id !== heartId && id !== heartId + 1 && id !== heartId + 2))
    }, 2000)
  }

  return (
    <>
      <audio ref={audioRef} src="/meow.mp3" preload="auto" />

      {/* Floating Hearts */}
      <AnimatePresence>
        {hearts.map((heartId, index) => (
          <motion.div
            key={heartId}
            initial={{
              opacity: 1,
              y: 0,
              scale: 0,
              right: 70 + (index - 1) * 30,
            }}
            animate={{
              opacity: [1, 1, 0],
              y: -150,
              scale: [0.5, 1.5, 1],
            }}
            exit={{ opacity: 0 }}
            transition={{
              duration: 2,
              ease: "easeOut"
            }}
            className="fixed bottom-32 z-50 pointer-events-none text-4xl"
            style={{
              right: `${70 + (index - 1) * 35}px`,
            }}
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
