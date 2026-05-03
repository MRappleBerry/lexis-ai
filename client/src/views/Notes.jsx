import { useState } from 'react'

const DEFAULT_TITLE = 'Judicial Review & Constitutional Authority'
const DEFAULT_BODY = `Key Principle: Marbury v. Madison established the Supreme Court's power to determine constitutionality of laws.

Implications:
• Court has final authority on constitutional interpretation
• "It is emphatically the province and duty of the judicial department to say what the law is"
• Creates checks & balances between branches

Historical Context:
• 1803 decision during Jefferson administration
• Political tension between executive and judiciary
• Marshall's brilliant reasoning limited immediate power while establishing long-term authority

Related Doctrine: Stare Decisis
• Future courts must follow this precedent
• Vertical stare decisis applies nationwide
• Defines relationship between federal courts

Study Notes:
- Connect to Federalist 10 & 51 on separation of powers
- Contrast with Dred Scott v. Sanford (flawed judicial review)
- Compare international approaches to constitutional review`

export default function Notes() {
  const [title, setTitle] = useState(DEFAULT_TITLE)
  const [body, setBody] = useState(DEFAULT_BODY)
  const [saved, setSaved] = useState(false)

  function handleSave() {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="p-8 max-w-3xl mx-auto">
      <div className="flex items-center justify-between mb-2">
        <h1 className="text-2xl font-bold">My Notes</h1>
        <span className="text-xs text-slate-500 bg-slate-800 border border-slate-700 rounded-lg px-3 py-1">
          📎 Linked to: Marbury v. Madison
        </span>
      </div>
      <p className="text-slate-400 text-sm mb-6">Notion-style editor — type freely and save when ready.</p>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden focus-within:border-blue-600 transition-colors">
        <input
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="Note title..."
          className="w-full bg-transparent text-xl font-bold text-slate-100 placeholder-slate-600 px-6 pt-6 pb-3 focus:outline-none border-b border-slate-800"
        />
        <textarea
          value={body}
          onChange={e => setBody(e.target.value)}
          placeholder="Start typing your notes here..."
          rows={18}
          className="w-full bg-transparent text-sm text-slate-300 placeholder-slate-600 px-6 py-4 focus:outline-none resize-none leading-relaxed"
        />
      </div>

      <div className="flex gap-3 mt-4">
        <button onClick={handleSave} className={`px-5 py-2 rounded-lg text-sm font-medium transition-colors ${saved ? 'bg-emerald-600 text-white' : 'bg-blue-600 hover:bg-blue-500 text-white'}`}>
          {saved ? '✓ Saved!' : 'Save Note'}
        </button>
        <button className="px-5 py-2 rounded-lg text-sm font-medium bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors border border-slate-700">
          🔗 Link to Case
        </button>
      </div>
    </div>
  )
}
