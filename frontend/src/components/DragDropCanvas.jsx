import React, { useState } from 'react'

function ToolboxItem({ type, onDragStart }){
  return (
    <div
      draggable
      onDragStart={(e)=> onDragStart(e, type)}
      className="p-3 bg-sky-100 rounded cursor-grab"
    >
      {type}
    </div>
  )
}

function Block({ block }){
  return (
    <div className="p-3 bg-white border rounded shadow-sm">
      <div className="text-sm font-semibold">{block.type}</div>
      <div className="text-xs text-slate-500">id: {block.id}</div>
    </div>
  )
}

export default function DragDropCanvas(){
  const [blocks, setBlocks] = useState([])

  function handleDragStart(e, type){
    e.dataTransfer.setData('text/plain', type)
  }

  function handleDrop(e){
    e.preventDefault()
    const type = e.dataTransfer.getData('text/plain') || 'Block'
    const id = `${type.toLowerCase().replace(/\s+/g,'_')}_${Date.now()}`
    setBlocks(prev => [...prev, { id, type }])
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <aside className="col-span-1">
        <div className="text-sky-600 font-medium">Toolbox</div>
        <div className="mt-4 space-y-3">
          <ToolboxItem type="Text Block" onDragStart={handleDragStart} />
          <ToolboxItem type="Decision Block" onDragStart={handleDragStart} />
          <ToolboxItem type="API Block" onDragStart={handleDragStart} />
        </div>
      </aside>

      <section className="col-span-2">
        <div
          className="min-h-[240px] p-6 bg-slate-50 rounded border-2 border-dashed border-sky-200"
          onDragOver={(e)=> e.preventDefault()}
          onDrop={handleDrop}
        >
          <div className="text-sky-700 font-medium">Canvas</div>
          <div className="mt-4 grid grid-cols-2 gap-3">
            {blocks.length === 0 && (
              <div className="text-slate-400">Drop blocks from the toolbox here.</div>
            )}
            {blocks.map(b => (
              <Block key={b.id} block={b} />
            ))}
          </div>
        </div>

        <div className="mt-4 flex gap-3">
          <button
            className="px-4 py-2 bg-sky-600 text-white rounded"
            onClick={()=>{
              // quick save to localStorage
              const proj = { title: 'Untitled', mode: 'explore', data: { blocks } }
              localStorage.setItem('ezteach_preview', JSON.stringify(proj))
              alert('Saved locally (preview)')
            }}
          >Save locally</button>

          <button
            className="px-4 py-2 bg-white border rounded"
            onClick={async ()=>{
              const proj = { title: 'Untitled', mode: 'explore', data: { blocks } }
              try{
                const res = await fetch('/api/projects', {
                  method: 'POST', headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify(proj)
                })
                if(res.ok) alert('Saved to backend')
                else alert('Save failed')
              }catch(e){
                alert('Error saving: ' + e.message)
              }
            }}
          >Save to backend</button>
        </div>
      </section>
    </div>
  )
}
