import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  const [videos, setVideos] = useState<any[]>([])
  const [cap, setCap] = useState('')

  const upload = (e: any) => {
    const file = e.target.files[0]
    if (!file) return
    const url = URL.createObjectURL(file)
    setVideos([{ url, cap, type: file.type }, ...videos])
    alert('হয়ে গেছে! ভিডিও আপলোড হয়ে গেছে')
  }

  return (
    <div style={{ background: '#000', color: '#fff', minHeight: '100vh', padding: 12 }}>
      <h1>SOT TOK</h1>
      <div style={{ display: 'flex', gap: 10 }}>
        <div style={{ width: 60, height: 60, borderRadius: 50, border: '3px solid #ff0050', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>+</div>
        <div style={{ width: 60, height: 60, borderRadius: 50, border: '3px solid #ff0050', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>😎</div>
        <div style={{ width: 60, height: 60, borderRadius: 50, border: '3px solid #ff0050', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>🔥</div>
      </div>

      <div style={{ background: '#111', padding: 12, borderRadius: 12, marginTop: 15 }}>
        <h3>ভিডিও আপলোড করো</h3>
        <input type="file" accept="video/*,image/*" onChange={upload} />
        <input placeholder="ক্যাপশন লেখো..." value={cap} onChange={e => setCap(e.target.value)} style={{ width: '90%', padding: 10, marginTop: 8, borderRadius: 10 }} />
      </div>

      {videos.length === 0 ? <p style={{ marginTop: 20 }}>এখনো কোনো ভিডিও নেই। উপরে থেকে আপলোড করো।</p> : null}

      {videos.map((v, i) => (
        <div key={i} style={{ background: '#111', marginTop: 15, borderRadius: 15, overflow: 'hidden' }}>
          {v.type.includes('video') ? <video src={v.url} controls style={{ width: '100%' }} /> : <img src={v.url} style={{ width: '100%' }} />}
          <div style={{ padding: 10 }}><b>@somnath___701</b> {v.cap}<br />❤️ Like &nbsp; 💬 Comment &nbsp; ↗ Share</div>
        </div>
      ))}

      <div style={{ marginTop: 20, textAlign: 'center' }}>
        <a href="/profile" style={{ color: '#fff', marginRight: 20 }}>👤 Profile</a>
        <a href="/feed" style={{ color: '#fff' }}>🎬 Feed</a>
      </div>
    </div>
  )
}