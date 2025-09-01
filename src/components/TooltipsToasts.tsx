import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export const TooltipsToasts: React.FC = () => {
  const [show, setShow] = useState(false)
  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Tooltips & Toasts</h2>
      <button onClick={() => setShow(true)} className="px-4 py-2 bg-neon text-black rounded-lg">Show Toast</button>
      <AnimatePresence>
        {show && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-6 right-6 bg-black/80 text-white px-6 py-3 rounded-lg shadow-lg"
          >
            Hello from a toast!
            <button onClick={() => setShow(false)} className="ml-4 text-neon">Close</button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
