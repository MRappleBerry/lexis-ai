const CARDS = [
  { icon: '🤖', title: 'AI Assistant',  subtitle: 'Ask legal questions',  view: 'chat',  desc: 'Get instant explanations of complex legal doctrines.' },
  { icon: '📚', title: 'Case Library',  subtitle: '1,245 cases',          view: 'cases', desc: 'Browse landmark legal cases by topic and date.' },
  { icon: '🧠', title: 'Study Mode',   subtitle: '82% mastery',           view: 'study', desc: 'Master legal concepts with flashcards and quizzes.' },
  { icon: '📝', title: 'My Notes',     subtitle: '28 notes',              view: 'notes', desc: 'Create and organise notes linked to cases.' },
]

const STATS = [
  { label: 'Cases Studied',   value: '87',   color: 'text-blue-400' },
  { label: 'Mastery Rate',    value: '82%',  color: 'text-emerald-400' },
  { label: 'Day Streak 🔥',   value: '12',   color: 'text-amber-400' },
  { label: 'This Week',       value: '4h 28m', color: 'text-cyan-400' },
]

export default function Dashboard({ onNavigate }) {
  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Welcome back, Alex 👋</h1>
        <p className="text-slate-400 mt-1">May 2, 2026 • 3 new cases added today</p>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {STATS.map(s => (
          <div key={s.label} className="bg-slate-900 border border-slate-800 rounded-xl p-4 text-center">
            <div className={`text-3xl font-bold ${s.color}`}>{s.value}</div>
            <div className="text-xs text-slate-400 mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Quick Access */}
      <div>
        <h2 className="text-lg font-semibold mb-4">Quick Access</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {CARDS.map(c => (
            <button
              key={c.view}
              onClick={() => onNavigate(c.view)}
              className="bg-slate-900 border border-slate-800 rounded-xl p-5 text-left hover:border-blue-600 hover:bg-slate-800 transition-all group"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-slate-800 group-hover:bg-blue-600/20 flex items-center justify-center text-xl transition-colors">
                  {c.icon}
                </div>
                <div>
                  <div className="font-semibold text-sm">{c.title}</div>
                  <div className="text-xs text-slate-400">{c.subtitle}</div>
                </div>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">{c.desc}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div>
        <h2 className="text-lg font-semibold mb-4">Recent Activity</h2>
        <div className="bg-slate-900 border border-slate-800 rounded-xl divide-y divide-slate-800">
          {[
            { icon: '📚', text: 'Read Marbury v. Madison', time: '2 hours ago' },
            { icon: '🧠', text: 'Completed Constitutional Law flashcards (92% mastery)', time: '5 hours ago' },
            { icon: '🤖', text: 'Asked AI about Miranda rights', time: 'Yesterday' },
            { icon: '📝', text: 'Added notes on Judicial Review', time: 'Yesterday' },
          ].map((a, i) => (
            <div key={i} className="flex items-center gap-4 px-5 py-3.5">
              <span className="text-xl">{a.icon}</span>
              <span className="flex-1 text-sm text-slate-300">{a.text}</span>
              <span className="text-xs text-slate-500">{a.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
