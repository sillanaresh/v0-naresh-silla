"use client"

import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { useEffect, useState } from "react"

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null
  }

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="fixed top-6 right-6 z-50 w-12 h-12 rounded-2xl bg-cyan-100/40 dark:bg-slate-800/40 backdrop-blur-xl border border-blue-200 dark:border-cyan-800 hover:bg-cyan-100/60 dark:hover:bg-slate-800/60 transition-all duration-300 flex items-center justify-center group"
      aria-label="Toggle theme"
    >
      {theme === "dark" ? (
        <Sun className="w-5 h-5 text-blue-700 dark:text-cyan-300 group-hover:rotate-180 transition-transform duration-500" />
      ) : (
        <Moon className="w-5 h-5 text-blue-700 dark:text-cyan-300 group-hover:-rotate-12 transition-transform duration-300" />
      )}
    </button>
  )
}
