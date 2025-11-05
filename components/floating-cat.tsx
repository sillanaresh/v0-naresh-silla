"use client"

import { useState, useRef } from "react"
import Image from "next/image"
import { motion } from "framer-motion"

export function FloatingCat() {
  const [isJiggling, setIsJiggling] = useState(false)
  const audioRef = useRef<HTMLAudioElement>(null)

  const handlePlay = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0
      audioRef.current.play()
    }
    setIsJiggling(true)
    setTimeout(() => setIsJiggling(false), 1000)
  }

  return (
    <>
      <audio ref={audioRef} src="/meow.mp3" preload="auto" />
      <motion.div
        className="fixed bottom-6 right-6 z-50 flex flex-col items-center gap-2 cursor-pointer group"
        onClick={handlePlay}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        animate={isJiggling ? { rotate: [-5, 5, -5, 5, 0] } : {}}
        transition={isJiggling ? { duration: 0.5 } : {}}
      >
        <div className="relative">
          <div className="absolute inset-0 bg-blue-500/20 dark:bg-blue-400/20 rounded-full blur-xl scale-110 group-hover:bg-blue-500/30 dark:group-hover:bg-blue-400/30 transition-all duration-300" />
          <div className="relative bg-white dark:bg-black p-3 rounded-full shadow-2xl border-2 border-gray-200 dark:border-gray-800 group-hover:border-blue-500 dark:group-hover:border-blue-400 transition-all duration-300">
            <Image
              src="/images/cat.png"
              alt="Play with me!"
              width={60}
              height={60}
              className="w-12 h-12 md:w-14 md:h-14"
            />
          </div>
        </div>
        <div className="bg-white dark:bg-black px-3 py-1.5 rounded-full shadow-lg border border-gray-200 dark:border-gray-800 group-hover:border-blue-500 dark:group-hover:border-blue-400 transition-all duration-300">
          <span className="text-xs font-medium text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400">
            Play with me!
          </span>
        </div>
      </motion.div>
    </>
  )
}
