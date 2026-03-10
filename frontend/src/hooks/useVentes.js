import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { fetchVentes, createVente, annulerVente } from '../api/ventesApi'
import toast from 'react-hot-toast'

export const useVentes = (f = {}) => useQuery({ queryKey: ['ventes', f], queryFn: () => fetchVentes(f) })

export const useCreateVente = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: createVente,
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['ventes'] }); qc.invalidateQueries({ queryKey: ['medicaments'] }); qc.invalidateQueries({ queryKey: ['alertes'] }); toast.success('Vente enregistree') },
    onError: e => { const m = e.response?.data?.lignes?.[0] || e.response?.data?.detail || 'Erreur vente'; toast.error(m) },
  })
}

export const useAnnulerVente = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: annulerVente,
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['ventes'] }); qc.invalidateQueries({ queryKey: ['medicaments'] }); toast.success('Vente annulee - stock reintegre') },
    onError: e => toast.error(e.response?.data?.detail || 'Erreur annulation'),
  })
}
