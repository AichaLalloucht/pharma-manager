import api from './axiosConfig'

export const fetchCategories  = async ()     => (await api.get('/categories/')).data
export const createCategorie  = async (data) => (await api.post('/categories/', data)).data
export const updateCategorie  = async ({ id, ...d }) => (await api.patch(`/categories/${id}/`, d)).data
export const deleteCategorie  = async (id)   => api.delete(`/categories/${id}/`)
