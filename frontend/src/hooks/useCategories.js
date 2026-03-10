import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { fetchCategories, createCategorie, updateCategorie, deleteCategorie } from '../api/categoriesApi'
import toast from 'react-hot-toast'

export const useCategories = () => useQuery({ queryKey: ['categories'], queryFn: fetchCategories })

export const useCreateCategorie = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: createCategorie,
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['categories'] }); toast.success('Categorie creee') },
    onError: e => toast.error(e.response?.data?.detail || 'Erreur'),
  })
}

export const useUpdateCategorie = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: updateCategorie,
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['categories'] }); toast.success('Categorie mise a jour') },
    onError: e => toast.error(e.response?.data?.detail || 'Erreur'),
  })
}

export const useDeleteCategorie = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: deleteCategorie,
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['categories'] }); toast.success('Categorie supprimee') },
    onError: e => toast.error(e.response?.data?.detail || 'Impossible de supprimer'),
  })
}
