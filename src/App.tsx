import React from 'react'
import { ButtonsLab } from './components/ButtonsLab'
import { Loaders } from './components/Loaders'
import { TooltipsToasts } from './components/TooltipsToasts'
import { Cards } from './components/Cards'
import { TextAnimations } from './components/TextAnimations'

export default function App() {
  return (
    <div className="font-sans">
      <header className="text-center py-10">
        <h1 className="text-4xl font-bold text-neon">UI Playground</h1>
        <p className="text-gray-400 mt-2">A collection of interactive UI components & animations</p>
      </header>
      <main className="space-y-24 px-6 max-w-5xl mx-auto">
        <section id="buttons"><ButtonsLab /></section>
        <section id="loaders"><Loaders /></section>
        <section id="tooltips"><TooltipsToasts /></section>
        <section id="cards"><Cards /></section>
        <section id="text"><TextAnimations /></section>
      </main>
    </div>
  )
}
