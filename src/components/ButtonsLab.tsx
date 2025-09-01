import React from 'react'
import { motion } from 'framer-motion'

export const ButtonsLab: React.FC = () => {
  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Buttons Lab</h2>
      <div className="flex gap-6 flex-wrap">
        <motion.button whileHover={{ scale: 1.1 }} className="px-6 py-3 bg-neon text-black rounded-xl font-bold">
          Neon Hover
        </motion.button>
        <motion.button whileTap={{ scale: 0.9 }} className="px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-500 rounded-xl">
          Gradient Press
        </motion.button>
      </div>
    </div>
  )
}
