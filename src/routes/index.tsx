import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  const [videos, setVideos] = useState<any[]>([])
  const [cap, setCap] = useState('')
  const [showCreate, setShowCreate] = useState(false)

  // তোমার কোডের navigate / toast যাতে এরর না দেয়, তার জন্য এটা
  const navigate = (path: string) => { window.location.href = path }
  const toast = { success: (msg: string) => alert(msg) }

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

      {showCreate ? (
        <div style={{ background: '#111', padding: 12, borderRadius: 12, marginTop: 12, border: '2px solid #ff0050' }}>
          <h3>📸 ক্যামেরা খুলে গেছে - ভিডিও বানাও</h3>
          <input type="file" accept="video/*,image/*" capture="user" onChange={upload} />
          <button onClick={() => setShowCreate(false)} style={{ marginTop: 8, padding: '8px 15px', borderRadius: 20 }}>বন্ধ করো</button>
        </div>
      ) : null}

{/* ===== SOT TOK NEW UPDATE - DO NOT DELETE OLD CODE ===== */}

{/* 1. WORLD GROUP - KOLKATA */}
<div style={{ margin: 12, padding: 15, background: '#1a0033', borderRadius: 15, border: '2px solid #ff0050' }}>
  <h3>🌍 WORLD GROUP</h3>
  <p>SOT ID: 85953415 • @kolkataofficial • 🔴 LIVE • 45.2K members</p>
  <p style={{ fontSize: 12, opacity: 0.8 }}>কলকাতা - হাওড়া ব্রিজ • ৮ সিটের লাইভ রুম</p>
  <button onClick={() => navigate('/group/85953415')} style={{ background: '#ff0050', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: 20, width: '100%' }}>Join Group</button>
</div>

{/* 2. BANKURA GROUP */}
<div style={{ margin: 12, padding: 15, background: '#1a0033', borderRadius: 15, border: '2px solid #a100ff' }}>
  <h3>🌍 BANKURA GROUP - SOT TOK GROUP</h3>
  <p>SOT ID: SOTF19D6786 • @sottokofficial • 🔴 LIVE • 10K members</p>
  <p style={{ fontSize: 12, opacity: 0.8 }}>বাঁকুড়া - টেরাকোটা মন্দির • ৮ সিটের লাইভ রুম</p>
  <button onClick={() => navigate('/group/SOTF19D6786')} style={{ background: '#a100ff', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: 20, width: '100%' }}>Join Group</button>
</div>

{/* 3. BEAUTIFUL CAMERA - MANY FEATURES */}
<div style={{ margin: 12, padding: 15, background: 'linear-gradient(45deg,#ff0050,#a100ff)', borderRadius: 15 }}>
  <h3>📸 সুন্দর ক্যামেরা</h3>
  <p style={{ fontSize: 12 }}>আগের মতোই, কিন্তু আরও সুন্দর - অনেক ফিচার</p>
  <div style={{ display: 'flex', gap: 8, overflowX: 'auto', marginTop: 10 }}>
    <div style={{ background: '#fff', color: '#000', padding: 12, borderRadius: 12, minWidth: 80, textAlign: 'center' }}>✨<br/>বিউটি</div>
    <div style={{ background: '#fff', color: '#000', padding: 12, borderRadius: 12, minWidth: 80, textAlign: 'center' }}>🎨<br/>ফিল্টার</div>
    <div style={{ background: '#fff', color: '#000', padding: 12, borderRadius: 12, minWidth: 80, textAlign: 'center' }}>🐰<br/>ইফেক্ট</div>
    <div style={{ background: '#fff', color: '#000', padding: 12, borderRadius: 12, minWidth: 80, textAlign: 'center' }}>💄<br/>মেকআপ</div>
    <div style={{ background: '#fff', color: '#000', padding: 12, borderRadius: 12, minWidth: 80, textAlign: 'center' }}>🌙<br/>নাইট</div>
    <div style={{ background: '#fff', color: '#000', padding: 12, borderRadius: 12, minWidth: 80, textAlign: 'center' }}>⏱️<br/>টাইমার</div>
    <div style={{ background: '#fff', color: '#000', padding: 12, borderRadius: 12, minWidth: 80, textAlign: 'center' }}>⚡<br/>ফ্ল্যাশ</div>
    <div style={{ background: '#fff', color: '#000', padding: 12, borderRadius: 12, minWidth: 80, textAlign: 'center' }}>🔄<br/>উল্টো ক্যামেরা</div>
    <div style={{ background: '#fff', color: '#000', padding: 12, borderRadius: 12, minWidth: 80, textAlign: 'center' }}>🎬<br/>HD ভিডিও</div>
  </div>
  <button onClick={() => setShowCreate(true)} style={{ background: '#fff', color: '#000', border: 'none', padding: '12px 20px', borderRadius: 20, width: '100%', marginTop: 10, fontWeight: 'bold' }}>📸 ক্যামেরা খোলো - ভিডিও বানাও</button>
</div>

{/* 4. GALLERY SONG + MUSIC CLICK = VIDEO */}
<div style={{ margin: 12, padding: 15, background: '#111', borderRadius: 15, border: '1px solid #333' }}>
  <h3>🎵 গ্যালারি থেকে গান অ্যাড করো</h3>
  <p style={{ fontSize: 12, opacity: 0.8 }}>গানে ক্লিক করলেই সেই গান দিয়ে ভিডিও বানাতে পারবে</p>
  <label style={{ background: '#222', padding: '10px 15px', borderRadius: 20, display: 'block', textAlign: 'center', cursor: 'pointer', marginTop: 8 }}>
    🎵 গ্যালারি থেকে গান বেছে নাও
    <input type="file" accept="audio/*" style={{ display: 'none' }} onChange={(e) => { toast.success('গান অ্যাড হয়ে গেছে!'); setShowCreate(true); }} />
  </label>

  {/* MUSIC LIST - CLICK TO MAKE VIDEO */}
  <div style={{ marginTop: 12 }}>
    <div onClick={() => { toast.success('এই গান দিয়ে ভিডিও বানাচ্ছো...'); setShowCreate(true); }} style={{ background: '#222', padding: 12, borderRadius: 12, marginBottom: 8, display: 'flex', justifyContent: 'space-between' }}>
      <span>🎵 বাংলা - তোমাকে চাই</span><span>▶️ ভিডিও বানাও</span>
    </div>
    <div onClick={() => { toast.success('এই গান দিয়ে ভিডিও বানাচ্ছো...'); setShowCreate(true); }} style={{ background: '#222', padding: 12, borderRadius: 12, marginBottom: 8, display: 'flex', justifyContent: 'space-between' }}>
      <span>🎵 হিন্দি - Trending Song</span><span>▶️ ভিডিও বানাও</span>
    </div>
    <div onClick={() => { toast.success('এই গান দিয়ে ভিডিও বানাচ্ছো...'); setShowCreate(true); }} style={{ background: '#222', padding: 12, borderRadius: 12, marginBottom: 8, display: 'flex', justifyContent: 'space-between' }}>
      <span>🎵 ভোজপুরি - Hit Song</span><span>▶️ ভিডিও বানাও</span>
    </div>
    <div onClick={() => { toast.success('এই গান দিয়ে ভিডিও বানাচ্ছো...'); setShowCreate(true); }} style={{ background: '#222', padding: 12, borderRadius: 12, display: 'flex', justifyContent: 'space-between' }}>
      <span>🎵 Trending - Viral Music</span><span>▶️ ভিডিও বানাও</span>
    </div>
  </div>
  <p style={{ fontSize: 11, opacity: 0.6, marginTop: 8 }}>👆 যেকোনো গানে ক্লিক করো - ক্যামেরা খুলবে - ভিডিও বানাতে পারবে</p>
</div>

{/* 5. 8 SEAT LIVE ROOM */}
<div style={{ margin: 12, padding: 15, background: '#111', borderRadius: 15 }}>
  <h4>🎤 ৮ সিটের লাইভ রুম - সবাই সবার সাথে কথা বলতে পারবে</h4>
  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: 8, marginTop: 10 }}>
    <div style={{ background: '#222', padding: 10, borderRadius: 10, textAlign: 'center' }}>👑 হোস্ট<br/>🎤</div>
    <div style={{ background: '#222', padding: 10, borderRadius: 10, textAlign: 'center' }}>সিট 2<br/>🎤</div>
    <div style={{ background: '#222', padding: 10, borderRadius: 10, textAlign: 'center' }}>সিট 3<br/>🔇</div>
    <div style={{ background: '#222', padding: 10, borderRadius: 10, textAlign: 'center' }}>সিট 4<br/>🎤</div>
    <div style={{ background: '#222', padding: 10, borderRadius: 10, textAlign: 'center' }}>সিট 5<br/>+ Join</div>
    <div style={{ background: '#222', padding: 10, borderRadius: 10, textAlign: 'center' }}>সিট 6<br/>+ Join</div>
    <div style={{ background: '#222', padding: 10, borderRadius: 10, textAlign: 'center' }}>সিট 7<br/>+ Join</div>
    <div style={{ background: '#222', padding: 10, borderRadius: 10, textAlign: 'center' }}>সিট 8<br/>+ Join</div>
  </div>
</div>

{/* ===== NEW UPDATE END ===== */}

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