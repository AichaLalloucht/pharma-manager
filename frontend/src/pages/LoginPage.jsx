import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function LoginPage() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ username: '', password: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const submit = async () => {
    if (!form.username || !form.password) { setError('Veuillez remplir tous les champs.'); return }
    setLoading(true); setError('')
    await new Promise(r => setTimeout(r, 700))
    localStorage.setItem('pharma_auth', 'demo')
    navigate('/dashboard')
  }

  return (
    <div style={S.page}>
      <div style={S.nav}>
        <div style={S.navBrand}>my<span style={{ color: '#2563eb' }}>pharmacy</span>.com</div>
        <div style={S.navLinks}>
          <button style={S.btnOutline}>Sign up</button>
          <button style={S.btnFill}>Sign in</button>
          <div style={S.searchBox}>
            <span style={{ color: '#94a3b8', fontSize: 16 }}>🔍</span>
          </div>
        </div>
      </div>

      <div style={S.body}>
        <div style={S.left} className="fade-up">
          <div style={S.diagonal1} />
          <div style={S.diagonal2} />

          <div style={S.leftContent}>
            <h1 style={S.hero}>Online<br /><span style={{ color: '#2563eb' }}>Pharmacy</span></h1>
            <p style={S.heroSub}>Systeme de gestion de pharmacie<br />professionnel et efficace.</p>
            <button style={S.readMore}>Read More →</button>

            <div style={S.statsRow}>
              {[['1,240', 'Medicaments'], ['86', 'Ventes/jour'], ['4', 'Categories']].map(([v, l]) => (
                <div key={l} style={S.stat}>
                  <div style={S.statVal}>{v}</div>
                  <div style={S.statLbl}>{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={S.right} className="fade-up">
          <div style={S.shelf}>
            {[
              { color: '#ef4444', w: 44, h: 58, label: '25%\nOFF' },
              { color: '#2563eb', w: 36, h: 68 },
              { color: '#22c55e', w: 52, h: 52, label: '10%\nOFF' },
              { color: '#f59e0b', w: 38, h: 62 },
              { color: '#8b5cf6', w: 44, h: 55 },
              { color: '#0ea5e9', w: 34, h: 60, label: '15%\nOFF' },
            ].map((b, i) => (
              <div key={i} style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end' }}>
                {b.label && (
                  <div style={S.badge}>{b.label}</div>
                )}
                <div style={{ width: b.w, height: b.h, background: b.color, borderRadius: '4px 4px 2px 2px', opacity: .85, boxShadow: '0 4px 12px rgba(0,0,0,.15)' }} />
              </div>
            ))}
          </div>
          <div style={S.shelfLine} />
          <div style={S.shelf2}>
            {[
              { color: '#e11d48', w: 40, h: 48 },
              { color: '#2563eb', w: 32, h: 55 },
              { color: '#10b981', w: 48, h: 44 },
              { color: '#f97316', w: 36, h: 50 },
              { color: '#6366f1', w: 42, h: 46 },
            ].map((b, i) => (
              <div key={i} style={{ width: b.w, height: b.h, background: b.color, borderRadius: '4px 4px 2px 2px', opacity: .7, boxShadow: '0 3px 8px rgba(0,0,0,.12)' }} />
            ))}
          </div>
          <div style={S.shelfLine} />
        </div>
      </div>

      <div style={S.formOverlay}>
        <div style={S.formCard} className="fade-up">
          <h2 style={S.formTitle}>Connexion</h2>
          <p style={S.formSub}>Accedez a votre espace pharmacie</p>

          {error && <div style={S.errorBox}>{error}</div>}

          <div style={{ marginBottom: 14 }}>
            <label style={S.label}>Nom d'utilisateur</label>
            <input style={S.input} placeholder="ex: pharmacien" value={form.username}
              onChange={e => setForm(f => ({ ...f, username: e.target.value }))}
              onKeyDown={e => e.key === 'Enter' && submit()}
              onFocus={e => e.target.style.borderColor = '#2563eb'}
              onBlur={e => e.target.style.borderColor = '#e2e8f0'} />
          </div>

          <div style={{ marginBottom: 18 }}>
            <label style={S.label}>Mot de passe</label>
            <input style={S.input} type="password" placeholder="••••••••" value={form.password}
              onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
              onKeyDown={e => e.key === 'Enter' && submit()}
              onFocus={e => e.target.style.borderColor = '#2563eb'}
              onBlur={e => e.target.style.borderColor = '#e2e8f0'} />
          </div>

          <button onClick={submit} disabled={loading} style={S.loginBtn}>
            {loading ? <span style={S.spinner} /> : null}
            {loading ? 'Connexion...' : 'Se connecter'}
          </button>
          <p style={S.hint}>Mode demo — entrez n'importe quel identifiant</p>
        </div>
      </div>

      <div style={S.bottomNav}>
        {['HOME', 'PRODUCTS', 'CONTACT', 'ABOUT'].map((l, i) => (
          <span key={l} style={{ ...S.navItem, fontWeight: i === 1 ? 800 : 500, color: i === 1 ? '#1a3a6b' : '#64748b' }}>{l}</span>
        ))}
      </div>

      <style>{`@keyframes spin { to { transform: rotate(360deg) } } @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }`}</style>
    </div>
  )
}

const S = {
  page: { minHeight: '100vh', background: '#e8f0fb', fontFamily: 'Nunito, sans-serif', position: 'relative', overflow: 'hidden' },
  nav: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '18px 48px', background: 'white', boxShadow: '0 2px 8px rgba(0,0,0,.06)', position: 'relative', zIndex: 10 },
  navBrand: { fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 800, fontSize: 20, color: '#1a3a6b' },
  navLinks: { display: 'flex', alignItems: 'center', gap: 12 },
  btnOutline: { padding: '8px 20px', border: '2px solid #2563eb', borderRadius: 20, background: 'transparent', color: '#2563eb', fontWeight: 700, fontSize: 13, cursor: 'pointer' },
  btnFill: { padding: '8px 20px', border: 'none', borderRadius: 20, background: '#2563eb', color: 'white', fontWeight: 700, fontSize: 13, cursor: 'pointer', boxShadow: '0 3px 10px rgba(37,99,235,.35)' },
  searchBox: { width: 200, height: 36, border: '1.5px solid #e2e8f0', borderRadius: 20, display: 'flex', alignItems: 'center', paddingLeft: 14, background: 'white' },
  body: { display: 'flex', minHeight: 'calc(100vh - 130px)', position: 'relative' },
  left: { flex: 1, padding: '60px 48px', position: 'relative', overflow: 'hidden' },
  diagonal1: { position: 'absolute', top: 0, left: 0, width: '65%', height: '100%', background: 'rgba(255,255,255,.5)', clipPath: 'polygon(0 0, 100% 0, 75% 100%, 0 100%)', zIndex: 0 },
  diagonal2: { position: 'absolute', top: 0, left: 0, width: '45%', height: '100%', background: 'rgba(255,255,255,.7)', clipPath: 'polygon(0 0, 100% 0, 70% 100%, 0 100%)', zIndex: 0 },
  leftContent: { position: 'relative', zIndex: 1 },
  hero: { fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: 52, fontWeight: 800, color: '#1a3a6b', lineHeight: 1.1, marginBottom: 16 },
  heroSub: { color: '#64748b', fontSize: 14, lineHeight: 1.7, marginBottom: 28, maxWidth: 260 },
  readMore: { background: 'none', border: 'none', color: '#2563eb', fontWeight: 700, fontSize: 15, cursor: 'pointer', padding: 0, marginBottom: 36 },
  statsRow: { display: 'flex', gap: 24 },
  stat: { textAlign: 'center' },
  statVal: { fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: 22, fontWeight: 800, color: '#1a3a6b' },
  statLbl: { fontSize: 11, color: '#64748b', marginTop: 2 },
  right: { flex: 1.2, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '40px 60px 40px 20px', gap: 0 },
  shelf: { display: 'flex', alignItems: 'flex-end', gap: 10, marginBottom: 0, animation: 'float 4s ease-in-out infinite' },
  shelf2: { display: 'flex', alignItems: 'flex-end', gap: 12, marginBottom: 0 },
  shelfLine: { width: '100%', height: 6, background: 'linear-gradient(90deg, #cbd5e1, #94a3b8)', borderRadius: 3, margin: '4px 0' },
  badge: { position: 'absolute', top: -12, background: 'white', border: '2px solid #e2e8f0', borderRadius: 8, padding: '3px 7px', fontSize: 10, fontWeight: 800, color: '#1a3a6b', whiteSpace: 'pre-line', textAlign: 'center', zIndex: 2, boxShadow: '0 2px 8px rgba(0,0,0,.1)' },
  formOverlay: { position: 'fixed', right: 80, top: '50%', transform: 'translateY(-50%)', zIndex: 20 },
  formCard: { background: 'white', borderRadius: 20, padding: '32px 28px', width: 320, boxShadow: '0 20px 60px rgba(26,58,107,.2)', border: '1px solid #dbeafe' },
  formTitle: { fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: 22, fontWeight: 800, color: '#1a3a6b', marginBottom: 4 },
  formSub: { color: '#64748b', fontSize: 13, marginBottom: 22 },
  errorBox: { background: '#fef2f2', border: '1px solid #fecaca', borderRadius: 9, padding: '9px 13px', color: '#dc2626', fontSize: 13, marginBottom: 14 },
  label: { display: 'block', fontSize: 12, fontWeight: 700, color: '#334155', marginBottom: 5 },
  input: { width: '100%', padding: '10px 13px', border: '1.5px solid #e2e8f0', borderRadius: 9, fontSize: 14, outline: 'none', transition: 'border-color .18s', boxSizing: 'border-box', background: '#f8faff' },
  loginBtn: { width: '100%', padding: '12px', background: 'linear-gradient(135deg, #2563eb, #1d4ed8)', color: 'white', border: 'none', borderRadius: 12, fontSize: 14, fontWeight: 700, cursor: 'pointer', boxShadow: '0 4px 14px rgba(37,99,235,.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 },
  spinner: { width: 15, height: 15, border: '2px solid rgba(255,255,255,.4)', borderTopColor: 'white', borderRadius: '50%', display: 'inline-block', animation: 'spin .6s linear infinite' },
  hint: { textAlign: 'center', marginTop: 12, color: '#94a3b8', fontSize: 11 },
  bottomNav: { display: 'flex', justifyContent: 'center', gap: 36, padding: '14px', background: 'white', borderTop: '1px solid #e2e8f0', position: 'relative', zIndex: 10 },
  navItem: { fontSize: 13, letterSpacing: '.8px', cursor: 'pointer' },
}
