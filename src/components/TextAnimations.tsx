import React from 'react'
import { motion } from 'framer-motion'

export const TextAnimations: React.FC = () => {
  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Text Animations</h2>
      <motion.h3
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="text-neon text-3xl font-bold"
      >
        Neon Glow Text
      </motion.h3>
      <p className="text-gray-400 mt-2">Glitch, typing, and more effects can be added here.</p>
    </div>
  )
}
