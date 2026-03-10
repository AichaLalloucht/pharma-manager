import { useState } from 'react'
import { useCategories, useCreateCategorie, useUpdateCategorie, useDeleteCategorie } from '../hooks/useCategories'
import { Modal, Button, Badge, FormField, Input, Spinner, ErrorMsg, Empty } from '../components/common/UI'
import { Plus, Pencil, Trash2, Tag } from 'lucide-react'

function CatForm({ init, onSubmit, loading }) {
  const [f, setF] = useState(init || { nom: '', description: '' })
  const set = k => e => setF(p => ({ ...p, [k]: e.target.value }))
  return (
    <div>
      <div style={{ marginBottom: 14 }}>
        <FormField label="Nom de la categorie" required>
          <Input value={f.nom} onChange={set('nom')} placeholder="ex: Antibiotique" />
        </FormField>
      </div>
      <div style={{ marginBottom: 20 }}>
        <label style={{ display: 'block', fontSize: 13, fontWeight: 700, color: '#334155', marginBottom: 5 }}>Description</label>
        <textarea value={f.description} onChange={set('description')} rows={3} placeholder="Description optionnelle..."
          style={{ width: '100%', padding: '10px 13px', border: '1.5px solid #e2e8f0', borderRadius: 9, fontSize: 14, resize: 'vertical', outline: 'none', fontFamily: 'Nunito, sans-serif', boxSizing: 'border-box' }} />
      </div>
      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <Button variant="primary" onClick={() => onSubmit(f)} loading={loading}>
          {init ? 'Enregistrer' : 'Creer la categorie'}
        </Button>
      </div>
    </div>
  )
}

export default function CategoriesPage() {
  const [showAdd, setShowAdd]   = useState(false)
  const [editItem, setEditItem] = useState(null)
  const [delItem, setDelItem]   = useState(null)

  const { data, isLoading, error } = useCategories()
  const create = useCreateCategorie()
  const update = useUpdateCategorie()
  const del    = useDeleteCategorie()

  const cats = data?.results || data || []

  if (isLoading) return <Spinner />
  if (error)     return <ErrorMsg message="Impossible de charger les categories." />

  return (
    <div className="fade-up">
      <div style={S.hdr}>
        <div>
          <h1 style={S.title}>Categories</h1>
          <p style={S.sub}>{cats.length} categorie(s) enregistree(s)</p>
        </div>
        <Button variant="primary" onClick={() => setShowAdd(true)}><Plus size={15} /> Nouvelle categorie</Button>
      </div>

      {cats.length === 0 ? <Empty icon="🏷️" title="Aucune categorie" desc="Creez votre premiere categorie de medicaments." /> : (
        <div style={S.grid}>
          {cats.map(c => (
            <div key={c.id} style={S.card}>
              <div style={S.cardIcon}><Tag size={22} color="#2563eb" /></div>
              <div style={S.cardBody}>
                <div style={S.catName}>{c.nom}</div>
                {c.description && <div style={S.catDesc}>{c.description}</div>}
                <div style={{ marginTop: 10 }}>
                  <Badge variant="blue">
                    {c.medicaments_count !== undefined ? c.medicaments_count : '—'} medicament(s)
                  </Badge>
                </div>
              </div>
              <div style={S.cardActions}>
                <button style={S.act} onClick={() => setEditItem(c)} title="Modifier"><Pencil size={14} color="#2563eb" /></button>
                <button style={{ ...S.act, background: '#fef2f2' }} onClick={() => setDelItem(c)} title="Supprimer"><Trash2 size={14} color="#ef4444" /></button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal isOpen={showAdd} onClose={() => setShowAdd(false)} title="Nouvelle categorie" width={460}>
        <CatForm onSubmit={async d => { await create.mutateAsync(d); setShowAdd(false) }} loading={create.isPending} />
      </Modal>

      <Modal isOpen={!!editItem} onClose={() => setEditItem(null)} title="Modifier la categorie" width={460}>
        {editItem && (
          <CatForm
            init={{ nom: editItem.nom, description: editItem.description }}
            onSubmit={async d => { await update.mutateAsync({ id: editItem.id, ...d }); setEditItem(null) }}
            loading={update.isPending}
          />
        )}
      </Modal>

      <Modal isOpen={!!delItem} onClose={() => setDelItem(null)} title="Supprimer la categorie" width={400}>
        {delItem && (
          <div>
            <p style={{ color: '#475569', fontSize: 14, marginBottom: 22 }}>
              Supprimer <strong>{delItem.nom}</strong> ? Cette action est irreversible.
            </p>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
              <Button variant="ghost" onClick={() => setDelItem(null)}>Annuler</Button>
              <Button variant="danger" onClick={async () => { await del.mutateAsync(delItem.id); setDelItem(null) }} loading={del.isPending}>Supprimer</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}

const S = {
  hdr: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 28 },
  title: { fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: 26, fontWeight: 800, color: '#0f172a' },
  sub: { color: '#64748b', fontSize: 13, marginTop: 3 },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 },
  card: { background: 'white', borderRadius: 14, padding: '20px', boxShadow: '0 2px 10px rgba(0,0,0,.05)', border: '1px solid #f1f5f9', display: 'flex', gap: 14, alignItems: 'flex-start' },
  cardIcon: { width: 46, height: 46, background: '#eff6ff', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  cardBody: { flex: 1 },
  catName: { fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 700, fontSize: 15, color: '#0f172a', marginBottom: 4 },
  catDesc: { fontSize: 13, color: '#64748b', lineHeight: 1.5 },
  cardActions: { display: 'flex', gap: 6, flexShrink: 0 },
  act: { width: 30, height: 30, border: 'none', background: '#eff6ff', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' },
}
