import { useEffect } from 'react'
import { X } from 'lucide-react'

export function Modal({ isOpen, onClose, title, children, width = 560 }) {
  useEffect(() => {
    const h = e => e.key === 'Escape' && onClose()
    if (isOpen) document.addEventListener('keydown', h)
    return () => document.removeEventListener('keydown', h)
  }, [isOpen, onClose])

  if (!isOpen) return null
  return (
    <div style={MS.overlay} onClick={onClose}>
      <div style={{ ...MS.modal, maxWidth: width }} onClick={e => e.stopPropagation()} className="fade-up">
        <div style={MS.header}>
          <h3 style={MS.title}>{title}</h3>
          <button onClick={onClose} style={MS.close}><X size={17} /></button>
        </div>
        <div style={{ padding: 24 }}>{children}</div>
      </div>
    </div>
  )
}

const MS = {
  overlay: { position: 'fixed', inset: 0, background: 'rgba(15,31,61,.5)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: 20 },
  modal: { background: 'white', borderRadius: 18, width: '100%', boxShadow: '0 20px 60px rgba(0,0,0,.2)', overflow: 'hidden' },
  header: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '18px 24px', borderBottom: '1px solid #f1f5f9', background: 'linear-gradient(135deg, #eff6ff 0%, #fff 100%)' },
  title: { fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: 16, fontWeight: 700, color: '#0f172a' },
  close: { width: 30, height: 30, border: 'none', background: '#f1f5f9', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#64748b', cursor: 'pointer' },
}

export function Button({ children, variant = 'primary', size = 'md', loading, ...props }) {
  const base = { display: 'inline-flex', alignItems: 'center', gap: 7, border: 'none', borderRadius: 10, fontFamily: 'Nunito, sans-serif', fontWeight: 700, cursor: props.disabled || loading ? 'not-allowed' : 'pointer', transition: 'all .18s', whiteSpace: 'nowrap' }
  const variants = {
    primary:   { background: 'linear-gradient(135deg, #2563eb, #1d4ed8)', color: 'white', boxShadow: '0 3px 12px rgba(37,99,235,.35)' },
    secondary: { background: '#eff6ff', color: '#2563eb', border: '1.5px solid #bfdbfe' },
    danger:    { background: '#fef2f2', color: '#ef4444', border: '1.5px solid #fecaca' },
    ghost:     { background: 'transparent', color: '#64748b', border: '1.5px solid #e2e8f0' },
  }
  const sizes = { sm: { padding: '6px 13px', fontSize: 13 }, md: { padding: '9px 18px', fontSize: 14 }, lg: { padding: '12px 26px', fontSize: 15 } }
  return (
    <button style={{ ...base, ...variants[variant], ...sizes[size], opacity: loading ? .7 : 1 }} {...props}>
      {loading && <span style={{ width: 13, height: 13, border: '2px solid currentColor', borderTopColor: 'transparent', borderRadius: '50%', display: 'inline-block', animation: 'spin .6s linear infinite' }} />}
      {children}
    </button>
  )
}

export function Badge({ children, variant = 'default' }) {
  const v = {
    default: { background: '#f1f5f9', color: '#475569' },
    success: { background: '#dcfce7', color: '#16a34a' },
    warning: { background: '#fef3c7', color: '#d97706' },
    danger:  { background: '#fee2e2', color: '#dc2626' },
    blue:    { background: '#dbeafe', color: '#1d4ed8' },
    info:    { background: '#e0f2fe', color: '#0369a1' },
  }
  return <span style={{ ...v[variant], display: 'inline-flex', alignItems: 'center', gap: 4, padding: '3px 10px', borderRadius: 20, fontSize: 12, fontWeight: 700, letterSpacing: '.2px' }}>{children}</span>
}

export function FormField({ label, error, children, required }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
      {label && <label style={{ fontSize: 13, fontWeight: 700, color: '#334155' }}>{label}{required && <span style={{ color: '#ef4444', marginLeft: 3 }}>*</span>}</label>}
      {children}
      {error && <span style={{ fontSize: 12, color: '#ef4444' }}>{error}</span>}
    </div>
  )
}

export function Input({ ...props }) {
  return (
    <input
      style={{ padding: '10px 13px', border: '1.5px solid #e2e8f0', borderRadius: 9, fontSize: 14, color: '#0f172a', background: 'white', outline: 'none', width: '100%', transition: 'border-color .18s', boxSizing: 'border-box' }}
      onFocus={e => e.target.style.borderColor = '#3b82f6'}
      onBlur={e => e.target.style.borderColor = '#e2e8f0'}
      {...props}
    />
  )
}

export function Select({ children, ...props }) {
  return (
    <select
      style={{ padding: '10px 13px', border: '1.5px solid #e2e8f0', borderRadius: 9, fontSize: 14, color: '#0f172a', background: 'white', outline: 'none', width: '100%', cursor: 'pointer', boxSizing: 'border-box' }}
      onFocus={e => e.target.style.borderColor = '#3b82f6'}
      onBlur={e => e.target.style.borderColor = '#e2e8f0'}
      {...props}
    >{children}</select>
  )
}

export function Spinner({ text = 'Chargement...' }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 60, gap: 14 }}>
      <div style={{ width: 38, height: 38, border: '3px solid #dbeafe', borderTopColor: '#2563eb', borderRadius: '50%', animation: 'spin .7s linear infinite' }} />
      <span style={{ color: '#64748b', fontSize: 14 }}>{text}</span>
    </div>
  )
}

export function ErrorMsg({ message = 'Une erreur est survenue.' }) {
  return <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: 12, padding: '14px 18px', color: '#dc2626', fontSize: 14 }}>⚠️ {message}</div>
}

export function Empty({ icon, title, desc }) {
  return (
    <div style={{ textAlign: 'center', padding: '60px 20px', color: '#94a3b8' }}>
      <div style={{ fontSize: 46, marginBottom: 12 }}>{icon || '📭'}</div>
      <p style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: 15, fontWeight: 700, color: '#64748b', marginBottom: 6 }}>{title}</p>
      {desc && <p style={{ fontSize: 13 }}>{desc}</p>}
    </div>
  )
}
