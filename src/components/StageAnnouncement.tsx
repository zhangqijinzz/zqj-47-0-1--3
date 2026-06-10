import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { STAGE_NAMES, STAGE_EMOJI, STAGE_COLORS } from "@/types"
import type { GrowthStage } from "@/types"

interface StageAnnouncementProps {
  active: boolean
  plantName: string
  fromStage: GrowthStage
  toStage: GrowthStage
  duration?: number
  onComplete?: () => void
}

export default function StageAnnouncement({
  active,
  plantName,
  fromStage,
  toStage,
  duration = 3000,
  onComplete,
}: StageAnnouncementProps) {
  const [isVisible, setIsVisible] = useState(false)
  const color = STAGE_COLORS[toStage]

  useEffect(() => {
    if (active) {
      setIsVisible(true)
      const timer = setTimeout(() => {
        setIsVisible(false)
      }, duration)
      return () => clearTimeout(timer)
    } else {
      setIsVisible(false)
    }
  }, [active, duration])

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {isVisible && (
        <div className="fixed inset-0 pointer-events-none z-50 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="text-center"
          >
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.4 }}
              className="text-white text-lg mb-2 drop-shadow-lg"
              style={{ fontFamily: "'ZCOOL QingKe HuangYou', cursive" }}
            >
              {plantName}
            </motion.div>

            <motion.div
              initial={{ scale: 0, rotate: -10 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.3, type: "spring", stiffness: 200, damping: 15 }}
              className="text-8xl mb-4 drop-shadow-2xl"
            >
              {STAGE_EMOJI[toStage]}
            </motion.div>

            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.5, ease: "easeOut" }}
              className="relative"
            >
              <motion.div
                className="absolute inset-0 blur-xl opacity-60"
                style={{ backgroundColor: color }}
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.4, 0.7, 0.4],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              <h2
                className="relative text-7xl font-bold drop-shadow-2xl px-8 py-2"
                style={{
                  fontFamily: "'ZCOOL QingKe HuangYou', cursive",
                  color: color,
                  WebkitTextStroke: "2px white",
                }}
              >
                {STAGE_NAMES[toStage]}
              </h2>
            </motion.div>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.4 }}
              className="mt-4 flex items-center justify-center gap-3 text-white text-xl drop-shadow-lg"
              style={{ fontFamily: "'ZCOOL QingKe HuangYou', cursive" }}
            >
              <span className="opacity-70">{STAGE_EMOJI[fromStage]} {STAGE_NAMES[fromStage]}</span>
              <motion.span
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                →
              </motion.span>
              <span className="font-bold" style={{ color }}>
                {STAGE_EMOJI[toStage]} {STAGE_NAMES[toStage]}
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.5 }}
              className="mt-6 text-white/80 text-sm drop-shadow"
              style={{ fontFamily: "'Noto Sans SC', sans-serif" }}
            >
              ✨ 恭喜！新的成长里程碑 ✨
            </motion.div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
