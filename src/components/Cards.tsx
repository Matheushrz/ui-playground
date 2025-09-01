import React from 'react'
import { motion } from 'framer-motion'

export const Cards: React.FC = () => {
  const cards = ['Glass Card', 'Tilt Card', 'Neon Card']
  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Cards Hover Effects</h2>
      <div className="grid sm:grid-cols-3 gap-6">
        {cards.map((c, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05, rotate: 1 }}
            className="p-6 rounded-xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-lg"
          >
            {c}
          </motion.div>
        ))}
      </div>
    </div>
  )
}
