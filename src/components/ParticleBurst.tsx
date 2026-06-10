import { useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  color: string
  size: number
  life: number
  maxLife: number
  rotation: number
  rotationSpeed: number
}

interface ParticleBurstProps {
  active: boolean
  onComplete?: () => void
  centerX?: number
  centerY?: number
  particleCount?: number
  duration?: number
}

const PARTICLE_COLORS = [
  "#FF6B6B", "#4ECDC4", "#45B7D1", "#96CEB4",
  "#FFEAA7", "#DDA0DD", "#98D8C8", "#F7DC6F",
  "#BB8FCE", "#85C1E9", "#F8B500", "#FF69B4",
  "#7FFF00", "#FF4500", "#00CED1", "#FFD700",
]

export default function ParticleBurst({
  active,
  onComplete,
  centerX,
  centerY,
  particleCount = 80,
  duration = 2000,
}: ParticleBurstProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const particlesRef = useRef<Particle[]>([])
  const animationRef = useRef<number>()
  const startTimeRef = useRef<number>(0)

  useEffect(() => {
    if (!active) return

    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resizeCanvas()
    window.addEventListener("resize", resizeCanvas)

    const cx = centerX ?? window.innerWidth / 2
    const cy = centerY ?? window.innerHeight / 2

    particlesRef.current = Array.from({ length: particleCount }, () => {
      const angle = Math.random() * Math.PI * 2
      const speed = 2 + Math.random() * 8
      return {
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2,
        color: PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)],
        size: 4 + Math.random() * 8,
        life: 1,
        maxLife: 0.6 + Math.random() * 0.4,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.3,
      }
    })

    startTimeRef.current = performance.now()

    const animate = (time: number) => {
      const elapsed = time - startTimeRef.current
      const progress = Math.min(elapsed / duration, 1)

      ctx.clearRect(0, 0, canvas.width, canvas.height)

      particlesRef.current.forEach((p) => {
        p.vy += 0.15
        p.x += p.vx
        p.y += p.vy
        p.rotation += p.rotationSpeed
        p.life = Math.max(0, 1 - progress / p.maxLife)

        if (p.life <= 0) return

        ctx.save()
        ctx.translate(p.x, p.y)
        ctx.rotate(p.rotation)
        ctx.globalAlpha = p.life

        ctx.fillStyle = p.color
        ctx.beginPath()
        const s = p.size * p.life
        if (Math.random() > 0.7) {
          ctx.arc(0, 0, s / 2, 0, Math.PI * 2)
        } else {
          ctx.rect(-s / 2, -s / 2, s, s)
        }
        ctx.fill()

        ctx.shadowColor = p.color
        ctx.shadowBlur = 10
        ctx.fill()

        ctx.restore()
      })

      if (progress < 1) {
        animationRef.current = requestAnimationFrame(animate)
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height)
        onComplete?.()
      }
    }

    animationRef.current = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener("resize", resizeCanvas)
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [active, centerX, centerY, particleCount, duration, onComplete])

  return (
    <AnimatePresence>
      {active && (
        <motion.canvas
          ref={canvasRef}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 pointer-events-none z-50"
          style={{ background: "radial-gradient(circle, transparent 30%, rgba(0,0,0,0.1) 100%)" }}
        />
      )}
    </AnimatePresence>
  )
}
