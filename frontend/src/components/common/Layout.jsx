import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { LayoutDashboard, Pill, ShoppingCart, Tag, LogOut } from 'lucide-react'

const navItems = [
  { to: '/dashboard',   icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/medicaments', icon: Pill,            label: 'Medicaments' },
  { to: '/ventes',      icon: ShoppingCart,    label: 'Ventes' },
  { to: '/categories',  icon: Tag,             label: 'Categories' },
]

export default function Layout() {
  const navigate = useNavigate()
  const logout = () => { localStorage.removeItem('pharma_auth'); navigate('/login') }

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <aside style={S.sidebar}>
        <div style={S.brand}>
          <div style={S.brandIcon}>
            <Pill size={18} color="white" />
          </div>
          <div>
            <div style={S.brandName}>my<span style={{ color: '#93c5fd' }}>pharmacy</span></div>
            <div style={S.brandSub}>Manager</div>
          </div>
        </div>

        <nav style={S.nav}>
          {navItems.map(({ to, icon: Icon, label }) => (
            <NavLink key={to} to={to} style={({ isActive }) => ({ ...S.link, ...(isActive ? S.linkActive : {}) })}>
              <Icon size={17} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <button onClick={logout} style={S.logout}>
          <LogOut size={15} />
          <span>Deconnexion</span>
        </button>
      </aside>

      <main style={S.main}>
        <Outlet />
      </main>
    </div>
  )
}

const S = {
  sidebar: {
    width: 230, background: 'linear-gradient(180deg, #1a3a6b 0%, #1e40af 100%)',
    display: 'flex', flexDirection: 'column', padding: '24px 14px',
    position: 'sticky', top: 0, height: '100vh',
    boxShadow: '4px 0 24px rgba(26,58,107,.3)',
  },
  brand: { display: 'flex', alignItems: 'center', gap: 11, marginBottom: 36, paddingLeft: 6 },
  brandIcon: {
    width: 38, height: 38, background: 'rgba(255,255,255,.2)', borderRadius: 11,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    border: '1.5px solid rgba(255,255,255,.3)',
  },
  brandName: { fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 800, fontSize: 15, color: 'white' },
  brandSub: { fontSize: 11, color: 'rgba(255,255,255,.5)', marginTop: 1 },
  nav: { display: 'flex', flexDirection: 'column', gap: 3, flex: 1 },
  link: {
    display: 'flex', alignItems: 'center', gap: 10, padding: '10px 13px',
    borderRadius: 10, color: 'rgba(255,255,255,.65)', textDecoration: 'none',
    fontSize: 13.5, fontWeight: 600, transition: 'all .18s',
  },
  linkActive: { background: 'rgba(255,255,255,.15)', color: 'white', boxShadow: '0 2px 8px rgba(0,0,0,.15)' },
  main: { flex: 1, padding: '32px 36px', overflowY: 'auto' },
  logout: {
    display: 'flex', alignItems: 'center', gap: 8, padding: '9px 13px',
    background: 'rgba(255,255,255,.08)', border: '1px solid rgba(255,255,255,.15)',
    borderRadius: 10, color: 'rgba(255,255,255,.7)', fontSize: 13, cursor: 'pointer',
  },
}
