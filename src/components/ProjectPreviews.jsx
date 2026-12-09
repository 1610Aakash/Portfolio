import { Bot, LayoutDashboard, CheckCircle2, Circle, TrendingUp, Users, BriefcaseBusiness, Heart, MessageSquare } from 'lucide-react'

export function TaskoraPreview() {
  return (
    <div className="dashboard-preview taskora-preview" aria-label="Taskora dashboard preview">
      <aside className="mock-sidebar">
        <div className="mock-logo">T</div>
        <div className="mock-nav active" /><div className="mock-nav" /><div className="mock-nav" /><div className="mock-nav" />
      </aside>
      <main className="mock-main">
        <div className="mock-top"><span>Project overview</span><div className="mock-avatar">AR</div></div>
        <div className="mock-stats">
          <div><span>In progress</span><strong>12</strong></div>
          <div><span>Completed</span><strong>28</strong></div>
          <div><span>Team tasks</span><strong>8</strong></div>
        </div>
        <div className="mock-board">
          <div className="mock-column"><b>Backlog</b><TaskCard title="API integration" tag="High" /><TaskCard title="Dashboard UI" tag="Medium" /></div>
          <div className="mock-column"><b>In progress</b><TaskCard title="Auth workflow" tag="High" /><TaskCard title="AI assistant" tag="Medium" /></div>
        </div>
      </main>
      <aside className="mock-ai">
        <div className="ai-heading"><Bot size={15} /> AI Assistant</div>
        <p>Here's your project summary.</p>
        <div className="ai-line" /><div className="ai-line short" />
        <div className="ai-input">Ask about this project...</div>
      </aside>
    </div>
  )
}

function TaskCard({ title, tag }) {
  return <div className="mock-task"><Circle size={11} /><div><span>{title}</span><small className={tag === 'High' ? 'high' : ''}>{tag}</small></div></div>
}

export function EquiseedPreview() {
  return (
    <div className="dashboard-preview equiseed-preview" aria-label="Equiseed investment dashboard preview">
      <div className="equiseed-top"><strong>equiseed</strong><div><span /><span /><span /></div></div>
      <div className="equiseed-grid">
        <div className="equiseed-chart">
          <div className="chart-head"><div><small>Portfolio overview</small><strong>Investment activity</strong></div><TrendingUp size={18} /></div>
          <div className="chart-bars"><i /><i /><i /><i /><i /><i /><i /></div>
        </div>
        <div className="equiseed-startup">
          <small>Startup discovery</small>
          <div className="startup-row"><div className="startup-mark">N</div><div><strong>Nova Labs</strong><span>AI / SaaS</span></div><Heart size={14} /></div>
          <div className="startup-row"><div className="startup-mark aqua">C</div><div><strong>CloudCore</strong><span>Technology</span></div><Heart size={14} /></div>
        </div>
      </div>
    </div>
  )
}

export function ConnectPreview() {
  return (
    <div className="dashboard-preview connect-preview" aria-label="ConnectSphere social network preview">
      <div className="connect-side"><div className="connect-logo">C</div><Users /><BriefcaseBusiness /><MessageSquare /></div>
      <div className="connect-feed">
        <div className="feed-head">Community Feed</div>
        <div className="feed-post"><div className="post-avatar" /><div><strong>Arjun Mehta</strong><span>Frontend Developer</span><p>Excited to connect with the engineering community.</p></div></div>
        <div className="feed-post compact"><div className="post-avatar aqua" /><div><strong>Neha Sharma</strong><span>Product Designer</span></div><CheckCircle2 size={14} /></div>
      </div>
      <div className="connect-jobs"><small>Jobs for you</small><div><strong>React Developer</strong><span>Full-time · Remote</span></div><div><strong>UI Engineer</strong><span>Full-time · Hybrid</span></div></div>
    </div>
  )
}
