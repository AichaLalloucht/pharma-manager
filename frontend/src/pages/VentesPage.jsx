import { useState } from 'react'
import { useVentes, useCreateVente, useAnnulerVente } from '../hooks/useVentes'
import { useMedicaments } from '../hooks/useMedicaments'
import { Modal, Button, Badge, Select, Spinner, ErrorMsg, Empty } from '../components/common/UI'
import { Plus, Eye, XCircle, Trash2 } from 'lucide-react'

function VenteForm({ meds, onSubmit, loading }) {
  const [lignes, setLignes] = useState([{ medicament: '', quantite: 1 }])
  const [notes, setNotes] = useState('')

  const getMed = id => meds.find(m => m.id === parseInt(id))
  const total = lignes.reduce((a, l) => { const m = getMed(l.medicament); return a + (m ? parseFloat(m.prix_vente) * (parseInt(l.quantite) || 0) : 0) }, 0)

  const setLigne = (i, k, v) => setLignes(ls => ls.map((l, idx) => idx === i ? { ...l, [k]: v } : l))
  const addLigne = () => setLignes(ls => [...ls, { medicament: '', quantite: 1 }])
  const rmLigne  = i  => setLignes(ls => ls.filter((_, idx) => idx !== i))

  const submit = () => onSubmit({
    notes,
    lignes: lignes.filter(l => l.medicament && l.quantite).map(l => ({ medicament: parseInt(l.medicament), quantite: parseInt(l.quantite) }))
  })

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
        <span style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 700, fontSize: 14, color: '#0f172a' }}>Articles</span>
        <Button variant="secondary" size="sm" onClick={addLigne}><Plus size={13} /> Ajouter</Button>
      </div>

      {lignes.map((l, i) => {
        const m = getMed(l.medicament)
        return (
          <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 10 }}>
            <div style={{ flex: 3 }}>
              <Select value={l.medicament} onChange={e => setLigne(i, 'medicament', e.target.value)}>
                <option value="">-- Choisir un medicament --</option>
                {meds.map(med => <option key={med.id} value={med.id}>{med.nom} ({med.dosage}) — Stock: {med.stock_actuel}</option>)}
              </Select>
            </div>
            <input type="number" min="1" value={l.quantite} onChange={e => setLigne(i, 'quantite', e.target.value)}
              style={{ width: 70, padding: '10px 10px', border: '1.5px solid #e2e8f0', borderRadius: 9, fontSize: 14, textAlign: 'center', outline: 'none' }} />
            <span style={{ width: 110, textAlign: 'right', fontWeight: 700, color: '#2563eb', fontSize: 13 }}>
              {m ? `${(parseFloat(m.prix_vente) * (parseInt(l.quantite) || 0)).toFixed(2)} MAD` : '—'}
            </span>
            {lignes.length > 1 && (
              <button style={{ background: '#fef2f2', border: 'none', borderRadius: 7, padding: 7, cursor: 'pointer', display: 'flex' }} onClick={() => rmLigne(i)}>
                <Trash2 size={13} color="#ef4444" />
              </button>
            )}
          </div>
        )
      })}

      <div style={{ background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: 10, padding: '12px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '14px 0' }}>
        <span style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 700, fontSize: 14, color: '#1e40af' }}>Total TTC</span>
        <span style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 800, fontSize: 20, color: '#2563eb' }}>{total.toFixed(2)} MAD</span>
      </div>

      <div style={{ marginBottom: 16 }}>
        <label style={{ display: 'block', fontSize: 12, fontWeight: 700, color: '#334155', marginBottom: 5 }}>Notes (optionnel)</label>
        <textarea value={notes} onChange={e => setNotes(e.target.value)} rows={2} placeholder="Remarques..."
          style={{ width: '100%', padding: '10px 13px', border: '1.5px solid #e2e8f0', borderRadius: 9, fontSize: 14, resize: 'vertical', outline: 'none', fontFamily: 'Nunito, sans-serif', boxSizing: 'border-box' }} />
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <Button variant="primary" onClick={submit} loading={loading}>Enregistrer la vente</Button>
      </div>
    </div>
  )
}

export default function VentesPage() {
  const [dateFilter, setDateFilter] = useState('')
  const [showCreate, setShowCreate] = useState(false)
  const [detail, setDetail] = useState(null)
  const [confirmAnnul, setConfirmAnnul] = useState(null)

  const { data, isLoading, error } = useVentes({ date: dateFilter })
  const { data: medsData } = useMedicaments()
  const create  = useCreateVente()
  const annuler = useAnnulerVente()

  const ventes = data?.results || data || []
  const meds   = medsData?.results || medsData || []

  const statutBadge = {
    completee: <Badge variant="success">Complete</Badge>,
    annulee:   <Badge variant="danger">Annule</Badge>,
    en_cours:  <Badge variant="info">En cours</Badge>,
  }

  if (isLoading) return <Spinner />
  if (error) return <ErrorMsg message="Impossible de charger les ventes." />

  return (
    <div className="fade-up">
      <div style={S.hdr}>
        <div>
          <h1 style={S.title}>Ventes</h1>
          <p style={S.sub}>{ventes.length} vente(s){dateFilter ? ` le ${new Date(dateFilter).toLocaleDateString('fr-FR')}` : ''}</p>
        </div>
        <Button variant="primary" onClick={() => setShowCreate(true)}><Plus size={15} /> Nouvelle vente</Button>
      </div>

      <div style={S.filterBar}>
        <span style={{ fontSize: 13, fontWeight: 700, color: '#64748b' }}>Filtrer par date :</span>
        <input type="date" value={dateFilter} onChange={e => setDateFilter(e.target.value)}
          style={{ padding: '8px 12px', border: '1.5px solid #e2e8f0', borderRadius: 9, fontSize: 13, outline: 'none' }} />
        {dateFilter && <button style={S.clearBtn} onClick={() => setDateFilter('')}>x Effacer</button>}
      </div>

      {ventes.length === 0 ? <Empty icon="🧾" title="Aucune vente" desc="Enregistrez votre premiere vente." /> : (
        <div style={S.card}>
          <div style={S.tHead}><span>Reference</span><span>Date</span><span>Articles</span><span>Total</span><span>Statut</span><span>Actions</span></div>
          {ventes.map(v => (
            <div key={v.id} style={S.tRow}>
              <span style={{ fontWeight: 700, color: '#2563eb', fontSize: 12 }}>{v.reference}</span>
              <span style={{ color: '#475569', fontSize: 12 }}>{new Date(v.date_vente).toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' })}</span>
              <span style={{ color: '#475569' }}>{v.lignes?.length || 0} article(s)</span>
              <span style={{ fontWeight: 700 }}>{parseFloat(v.total_ttc).toFixed(2)} MAD</span>
              <span>{statutBadge[v.statut] || <Badge>{v.statut}</Badge>}</span>
              <div style={{ display: 'flex', gap: 6 }}>
                <button style={S.act} onClick={() => setDetail(v)}><Eye size={13} color="#2563eb" /></button>
                {v.statut !== 'annulee' && <button style={{ ...S.act, background: '#fef2f2' }} onClick={() => setConfirmAnnul(v)}><XCircle size={13} color="#ef4444" /></button>}
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal isOpen={showCreate} onClose={() => setShowCreate(false)} title="Nouvelle vente" width={660}>
        <VenteForm meds={meds} onSubmit={async d => { await create.mutateAsync(d); setShowCreate(false) }} loading={create.isPending} />
      </Modal>

      <Modal isOpen={!!detail} onClose={() => setDetail(null)} title={`Detail — ${detail?.reference}`} width={520}>
        {detail && (
          <div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 18 }}>
              <div><div style={S.dlbl}>Date</div><div style={{ fontSize: 14 }}>{new Date(detail.date_vente).toLocaleString('fr-FR')}</div></div>
              <div><div style={S.dlbl}>Statut</div>{statutBadge[detail.statut]}</div>
              {detail.notes && <div style={{ gridColumn: '1/-1' }}><div style={S.dlbl}>Notes</div><div style={{ fontSize: 14 }}>{detail.notes}</div></div>}
            </div>
            <div style={{ marginBottom: 14 }}>
              {detail.lignes?.map(l => (
                <div key={l.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 13px', background: '#f8fafc', borderRadius: 8, marginBottom: 4, fontSize: 13 }}>
                  <span style={{ fontWeight: 700 }}>{l.medicament_nom}</span>
                  <span style={{ color: '#64748b' }}>x{l.quantite} × {parseFloat(l.prix_unitaire).toFixed(2)} MAD</span>
                  <span style={{ fontWeight: 700, color: '#2563eb' }}>{parseFloat(l.sous_total).toFixed(2)} MAD</span>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '13px 16px', background: '#eff6ff', borderRadius: 10, border: '1px solid #bfdbfe' }}>
              <span style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 700, fontSize: 15 }}>Total TTC</span>
              <span style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 800, fontSize: 20, color: '#2563eb' }}>{parseFloat(detail.total_ttc).toFixed(2)} MAD</span>
            </div>
          </div>
        )}
      </Modal>

      <Modal isOpen={!!confirmAnnul} onClose={() => setConfirmAnnul(null)} title="Confirmer l'annulation" width={400}>
        {confirmAnnul && (
          <div>
            <p style={{ color: '#475569', fontSize: 14, marginBottom: 22 }}>
              Annuler <strong>{confirmAnnul.reference}</strong> ? Le stock sera reintegre.
            </p>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
              <Button variant="ghost" onClick={() => setConfirmAnnul(null)}>Fermer</Button>
              <Button variant="danger" onClick={async () => { await annuler.mutateAsync(confirmAnnul.id); setConfirmAnnul(null) }} loading={annuler.isPending}>
                Confirmer l'annulation
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}

const S = {
  hdr: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 },
  title: { fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: 26, fontWeight: 800, color: '#0f172a' },
  sub: { color: '#64748b', fontSize: 13, marginTop: 3 },
  filterBar: { display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20, background: 'white', padding: '11px 16px', borderRadius: 11, boxShadow: '0 2px 8px rgba(0,0,0,.04)' },
  clearBtn: { background: '#f1f5f9', border: 'none', borderRadius: 8, padding: '6px 11px', fontSize: 12, color: '#64748b', cursor: 'pointer' },
  card: { background: 'white', borderRadius: 14, boxShadow: '0 2px 10px rgba(0,0,0,.05)', overflow: 'hidden' },
  tHead: { display: 'grid', gridTemplateColumns: '1.4fr 1.4fr 1fr 1.2fr 1fr .8fr', padding: '11px 18px', background: '#f8fafc', fontSize: 11, fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '.5px' },
  tRow: { display: 'grid', gridTemplateColumns: '1.4fr 1.4fr 1fr 1.2fr 1fr .8fr', padding: '13px 18px', borderBottom: '1px solid #f1f5f9', alignItems: 'center', fontSize: 13 },
  act: { width: 28, height: 28, border: 'none', background: '#eff6ff', borderRadius: 7, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' },
  dlbl: { fontSize: 11, fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '.5px', marginBottom: 4 },
}
