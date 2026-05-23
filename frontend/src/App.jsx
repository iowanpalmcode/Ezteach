import React from 'react'
import DragDropCanvas from './components/DragDropCanvas'

export default function App(){
  return (
    <div className="min-h-screen bg-sky-50 p-6">
      <header className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-sky-800">EzTeach — Explore Mode (Prototype)</h1>
        <p className="mt-2 text-sky-700">Drag-and-drop blocks to build simple projects.</p>
      </header>
      <main className="max-w-4xl mx-auto mt-6">
        <DragDropCanvas />
      </main>
    </div>
  )
}
