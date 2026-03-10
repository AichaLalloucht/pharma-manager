import { useMedicaments, useMedicamentAlertes } from '../hooks/useMedicaments'
import { useVentes } from '../hooks/useVentes'
import { useCategories } from '../hooks/useCategories'
import { Spinner } from '../components/common/UI'
import { Badge } from '../components/common/UI'
import { Pill, ShoppingCart, AlertTriangle, TrendingUp, Tag } from 'lucide-react'

export default function DashboardPage() {
  const today = new Date().toISOString().split('T')[0]
  const { data: medsData }    = useMedicaments()
  const { data: alertesData } = useMedicamentAlertes()
  const { data: ventesData }  = useVentes({ date: today })
  const { data: catsData }    = useCategories()

  const totalMeds    = medsData?.count    || (medsData?.results || medsData || []).length
  const totalAlertes = alertesData?.count || (alertesData?.results || alertesData || []).length
  const totalCats    = catsData?.count    || (catsData?.results || catsData || []).length
  const ventesAujourd = ventesData?.results || ventesData || []
  const chiffreJour  = ventesAujourd.reduce((a, v) => a + parseFloat(v.total_ttc || 0), 0)
  const alertesList  = alertesData?.results || alertesData || []

  const stats = [
    { label: 'Medicaments actifs', value: totalMeds,    icon: Pill,          color: '#2563eb', bg: '#dbeafe' },
    { label: 'Alertes stock',      value: totalAlertes, icon: AlertTriangle, color: '#f59e0b', bg: '#fef3c7' },
    { label: 'Ventes du jour',     value: ventesAujourd.length, icon: ShoppingCart, color: '#10b981', bg: '#d1fae5' },
    { label: 'Chiffre du jour',    value: `${chiffreJour.toFixed(2)} MAD`, icon: TrendingUp, color: '#8b5cf6', bg: '#ede9fe' },
    { label: 'Categories',         value: totalCats,    icon: Tag,           color: '#0ea5e9', bg: '#e0f2fe' },
  ]

  return (
    <div className="fade-up">
      <div style={S.header}>
        <div>
          <h1 style={S.title}>Dashboard</h1>
          <p style={S.sub}>{new Date().toLocaleDateString('fr-FR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
        </div>
      </div>

      <div style={S.grid}>
        {stats.map((s, i) => (
          <div key={i} style={S.card}>
            <div style={{ ...S.icon, background: s.bg }}><s.icon size={21} color={s.color} /></div>
            <div>
              <div style={{ ...S.val, color: s.color }}>{s.value}</div>
              <div style={S.lbl}>{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      {alertesList.length > 0 && (
        <div style={S.section}>
          <div style={S.secHead}>
            <AlertTriangle size={17} color="#f59e0b" />
            <h2 style={S.secTitle}>Alertes de reapprovisionnement</h2>
            <Badge variant="warning">{alertesList.length} article(s)</Badge>
          </div>
          <div style={S.alertGrid}>
            {alertesList.map(m => (
              <div key={m.id} style={S.alertCard}>
                <div style={S.alertName}>{m.nom}</div>
                <div style={S.alertDosage}>{m.dosage} · {m.forme}</div>
                <div style={{ fontSize: 13, marginTop: 6 }}>
                  Stock : <strong style={{ color: '#ef4444' }}>{m.stock_actuel}</strong>
                  <span style={{ color: '#94a3b8' }}> / min {m.stock_minimum}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div style={S.section}>
        <h2 style={{ ...S.secTitle, marginBottom: 14 }}>Ventes du jour</h2>
        {ventesAujourd.length === 0 ? (
          <div style={{ textAlign: 'center', color: '#94a3b8', padding: '30px 0', fontSize: 14 }}>Aucune vente aujourd'hui</div>
        ) : (
          <div>
            <div style={S.tHead}>
              <span>Reference</span><span>Articles</span><span>Total</span><span>Statut</span>
            </div>
            {ventesAujourd.map(v => (
              <div key={v.id} style={S.tRow}>
                <span style={{ fontWeight: 700, color: '#2563eb', fontSize: 13 }}>{v.reference}</span>
                <span style={{ color: '#64748b' }}>{v.lignes?.length || 0} article(s)</span>
                <span style={{ fontWeight: 700 }}>{parseFloat(v.total_ttc).toFixed(2)} MAD</span>
                <Badge variant={v.statut === 'annulee' ? 'danger' : 'success'}>
                  {v.statut === 'completee' ? 'Complete' : v.statut === 'annulee' ? 'Annule' : 'En cours'}
                </Badge>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

const S = {
  header: { marginBottom: 28 },
  title: { fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: 28, fontWeight: 800, color: '#0f172a' },
  sub: { color: '#64748b', fontSize: 13, marginTop: 3, textTransform: 'capitalize' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 16, marginBottom: 28 },
  card: { background: 'white', borderRadius: 14, padding: '18px 20px', display: 'flex', alignItems: 'center', gap: 14, boxShadow: '0 2px 10px rgba(0,0,0,.05)', border: '1px solid #f1f5f9' },
  icon: { width: 48, height: 48, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center' },
  val: { fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: 22, fontWeight: 800 },
  lbl: { fontSize: 12, color: '#64748b', marginTop: 2 },
  section: { background: 'white', borderRadius: 14, padding: 22, marginBottom: 22, boxShadow: '0 2px 10px rgba(0,0,0,.05)' },
  secHead: { display: 'flex', alignItems: 'center', gap: 9, marginBottom: 16 },
  secTitle: { fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: 16, fontWeight: 700, color: '#0f172a', flex: 1 },
  alertGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(190px, 1fr))', gap: 10 },
  alertCard: { background: '#fffbeb', border: '1px solid #fde68a', borderRadius: 10, padding: '12px 14px' },
  alertName: { fontWeight: 700, fontSize: 13, color: '#0f172a' },
  alertDosage: { fontSize: 12, color: '#92400e', marginTop: 2 },
  tHead: { display: 'grid', gridTemplateColumns: '2fr 1fr 1.2fr 1fr', padding: '9px 14px', background: '#f8fafc', borderRadius: 8, fontSize: 11, fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '.5px', marginBottom: 4 },
  tRow: { display: 'grid', gridTemplateColumns: '2fr 1fr 1.2fr 1fr', padding: '12px 14px', borderBottom: '1px solid #f1f5f9', fontSize: 13, alignItems: 'center' },
}
