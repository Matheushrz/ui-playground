import React from 'react'

export const Loaders: React.FC = () => {
  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Loaders</h2>
      <div className="flex gap-6">
        <div className="w-10 h-10 border-4 border-neon border-t-transparent rounded-full animate-spin"></div>
        <div className="w-10 h-10 bg-neon animate-pulse rounded-full"></div>
      </div>
    </div>
  )
}
