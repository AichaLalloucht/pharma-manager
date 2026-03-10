import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { fetchMedicaments, fetchAlertes, createMedicament, updateMedicament, deleteMedicament } from '../api/medicamentsApi'
import toast from 'react-hot-toast'

export const useMedicaments      = (f = {}) => useQuery({ queryKey: ['medicaments', f], queryFn: () => fetchMedicaments(f) })
export const useMedicamentAlertes = ()      => useQuery({ queryKey: ['alertes'], queryFn: fetchAlertes })

export const useCreateMedicament = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: createMedicament,
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['medicaments'] }); qc.invalidateQueries({ queryKey: ['alertes'] }); toast.success('Medicament ajoute') },
    onError: e => toast.error(e.response?.data?.detail || 'Erreur creation'),
  })
}

export const useUpdateMedicament = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: updateMedicament,
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['medicaments'] }); qc.invalidateQueries({ queryKey: ['alertes'] }); toast.success('Medicament mis a jour') },
    onError: e => toast.error(e.response?.data?.detail || 'Erreur mise a jour'),
  })
}

export const useDeleteMedicament = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: deleteMedicament,
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['medicaments'] }); toast.success('Medicament archive') },
    onError: () => toast.error('Erreur suppression'),
  })
}
