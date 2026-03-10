import { useState } from 'react'
import { useMedicaments, useCreateMedicament, useUpdateMedicament, useDeleteMedicament } from '../hooks/useMedicaments'
import { useCategories } from '../hooks/useCategories'
import { Modal, Button, Badge, FormField, Input, Select, Spinner, ErrorMsg, Empty } from '../components/common/UI'
import { Plus, Search, Pencil, Trash2, AlertTriangle } from 'lucide-react'

const EMPTY_FORM = { nom: '', dci: '', categorie: '', forme: 'comprime', dosage: '', prix_achat: '', prix_vente: '', stock_actuel: '', stock_minimum: '', date_expiration: '', ordonnance_requise: false }

function MedForm({ init, onSubmit, loading }) {
  const [f, setF] = useState(init || EMPTY_FORM)
  const { data: catsData } = useCategories()
  const cats = catsData?.results || catsData || []
  const set = k => e => setF(p => ({ ...p, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }))

  const submit = () => onSubmit({
    ...f,
    categorie: parseInt(f.categorie),
    prix_achat: parseFloat(f.prix_achat),
    prix_vente: parseFloat(f.prix_vente),
    stock_actuel: parseInt(f.stock_actuel),
    stock_minimum: parseInt(f.stock_minimum),
  })

  return (
    <div>
      <div style={G2}>
        <FormField label="Nom commercial" required><Input value={f.nom} onChange={set('nom')} placeholder="ex: Amoxicilline" /></FormField>
        <FormField label="DCI"><Input value={f.dci} onChange={set('dci')} placeholder="Denomination commune" /></FormField>
      </div>
      <div style={G2}>
        <FormField label="Categorie" required>
          <Select value={f.categorie} onChange={set('categorie')}>
            <option value="">-- Choisir --</option>
            {cats.map(c => <option key={c.id} value={c.id}>{c.nom}</option>)}
          </Select>
        </FormField>
        <FormField label="Forme galenique" required>
          <Select value={f.forme} onChange={set('forme')}>
            <option value="comprime">Comprime</option>
            <option value="sirop">Sirop</option>
            <option value="injection">Injection</option>
            <option value="capsule">Capsule</option>
            <option value="pommade">Pommade</option>
            <option value="autre">Autre</option>
          </Select>
        </FormField>
      </div>
      <div style={G2}>
        <FormField label="Dosage" required><Input value={f.dosage} onChange={set('dosage')} placeholder="ex: 500mg" /></FormField>
        <FormField label="Date d'expiration" required><Input type="date" value={f.date_expiration} onChange={set('date_expiration')} /></FormField>
      </div>
      <div style={G2}>
        <FormField label="Prix achat (MAD)" required><Input type="number" step="0.01" value={f.prix_achat} onChange={set('prix_achat')} placeholder="0.00" /></FormField>
        <FormField label="Prix vente (MAD)" required><Input type="number" step="0.01" value={f.prix_vente} onChange={set('prix_vente')} placeholder="0.00" /></FormField>
      </div>
      <div style={G2}>
        <FormField label="Stock actuel" required><Input type="number" value={f.stock_actuel} onChange={set('stock_actuel')} placeholder="0" /></FormField>
        <FormField label="Stock minimum (alerte)" required><Input type="number" value={f.stock_minimum} onChange={set('stock_minimum')} placeholder="10" /></FormField>
      </div>
      <div style={{ marginBottom: 22 }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: 9, cursor: 'pointer', fontSize: 13, fontWeight: 700, color: '#334155' }}>
          <input type="checkbox" checked={f.ordonnance_requise} onChange={set('ordonnance_requise')} style={{ accentColor: '#2563eb', width: 15, height: 15 }} />
          Medicament sous ordonnance
        </label>
      </div>
      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <Button variant="primary" onClick={submit} loading={loading}>
          {init ? 'Enregistrer' : 'Ajouter le medicament'}
        </Button>
      </div>
    </div>
  )
}

const G2 = { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 14 }

export default function MedicamentsPage() {
  const [search, setSearch] = useState('')
  const [catFilter, setCatFilter] = useState('')
  const [showAdd, setShowAdd] = useState(false)
  const [editItem, setEditItem] = useState(null)
  const [delItem, setDelItem] = useState(null)

  const { data, isLoading, error } = useMedicaments({ search, categorie: catFilter })
  const { data: catsData } = useCategories()
  const create = useCreateMedicament()
  const update = useUpdateMedicament()
  const del    = useDeleteMedicament()

  const meds = data?.results || data || []
  const cats = catsData?.results || catsData || []

  if (isLoading) return <Spinner />
  if (error) return <ErrorMsg message="Impossible de charger les medicaments." />

  return (
    <div className="fade-up">
      <div style={S.hdr}>
        <div>
          <h1 style={S.title}>Medicaments</h1>
          <p style={S.sub}>{meds.length} medicament(s) actif(s)</p>
        </div>
        <Button variant="primary" onClick={() => setShowAdd(true)}><Plus size={15} /> Nouveau medicament</Button>
      </div>

      <div style={S.filters}>
        <div style={{ position: 'relative', flex: 1 }}>
          <Search size={15} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
          <input style={S.search} placeholder="Rechercher..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <Select value={catFilter} onChange={e => setCatFilter(e.target.value)} style={{ width: 200 }}>
          <option value="">Toutes les categories</option>
          {cats.map(c => <option key={c.id} value={c.id}>{c.nom}</option>)}
        </Select>
      </div>

      {meds.length === 0 ? <Empty icon="💊" title="Aucun medicament" desc="Ajoutez votre premier medicament." /> : (
        <div style={S.card}>
          <div style={S.tHead}><span>Medicament</span><span>Categorie</span><span>Stock</span><span>Prix vente</span><span>Expiration</span><span>Statut</span><span>Actions</span></div>
          {meds.map(m => (
            <div key={m.id} style={S.tRow}>
              <div>
                <div style={{ fontWeight: 700, fontSize: 14, color: '#0f172a' }}>{m.nom}</div>
                <div style={{ fontSize: 12, color: '#94a3b8', marginTop: 2 }}>{m.dosage}{m.dci && ` · ${m.dci}`}</div>
              </div>
              <span style={{ color: '#475569', fontSize: 13 }}>{m.categorie_detail?.nom || '—'}</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                {m.est_en_alerte && <AlertTriangle size={13} color="#f59e0b" />}
                <span style={{ color: m.est_en_alerte ? '#f59e0b' : '#22c55e', fontWeight: 700 }}>{m.stock_actuel}</span>
                <span style={{ color: '#94a3b8', fontSize: 11 }}>/ {m.stock_minimum}</span>
              </div>
              <span style={{ color: '#334155', fontWeight: 600 }}>{parseFloat(m.prix_vente).toFixed(2)} MAD</span>
              <span style={{ color: new Date(m.date_expiration) < new Date() ? '#ef4444' : '#475569', fontSize: 13 }}>
                {new Date(m.date_expiration).toLocaleDateString('fr-FR')}
              </span>
              <span>{m.est_en_alerte ? <Badge variant="warning">Stock bas</Badge> : <Badge variant="success">OK</Badge>}</span>
              <div style={{ display: 'flex', gap: 6 }}>
                <button style={S.act} onClick={() => setEditItem(m)}><Pencil size={13} color="#2563eb" /></button>
                <button style={{ ...S.act, background: '#fef2f2' }} onClick={() => setDelItem(m)}><Trash2 size={13} color="#ef4444" /></button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal isOpen={showAdd} onClose={() => setShowAdd(false)} title="Nouveau medicament" width={640}>
        <MedForm onSubmit={async d => { await create.mutateAsync(d); setShowAdd(false) }} loading={create.isPending} />
      </Modal>

      <Modal isOpen={!!editItem} onClose={() => setEditItem(null)} title="Modifier le medicament" width={640}>
        {editItem && <MedForm init={{ ...editItem }} onSubmit={async d => { await update.mutateAsync({ id: editItem.id, ...d }); setEditItem(null) }} loading={update.isPending} />}
      </Modal>

      <Modal isOpen={!!delItem} onClose={() => setDelItem(null)} title="Archiver le medicament" width={420}>
        {delItem && (
          <div>
            <p style={{ color: '#475569', fontSize: 14, marginBottom: 22 }}>Archiver <strong>{delItem.nom}</strong> ? Il ne sera plus visible dans la liste.</p>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
              <Button variant="ghost" onClick={() => setDelItem(null)}>Annuler</Button>
              <Button variant="danger" onClick={async () => { await del.mutateAsync(delItem.id); setDelItem(null) }} loading={del.isPending}>Archiver</Button>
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
  filters: { display: 'flex', gap: 12, marginBottom: 20 },
  search: { width: '100%', padding: '10px 14px 10px 36px', border: '1.5px solid #e2e8f0', borderRadius: 9, fontSize: 14, outline: 'none', background: 'white', boxSizing: 'border-box' },
  card: { background: 'white', borderRadius: 14, boxShadow: '0 2px 10px rgba(0,0,0,.05)', overflow: 'hidden' },
  tHead: { display: 'grid', gridTemplateColumns: '2fr 1.2fr 1fr 1fr 1fr 1fr .8fr', padding: '11px 18px', background: '#f8fafc', fontSize: 11, fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '.5px' },
  tRow: { display: 'grid', gridTemplateColumns: '2fr 1.2fr 1fr 1fr 1fr 1fr .8fr', padding: '13px 18px', borderBottom: '1px solid #f1f5f9', alignItems: 'center', fontSize: 13 },
  act: { width: 28, height: 28, border: 'none', background: '#eff6ff', borderRadius: 7, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' },
}
