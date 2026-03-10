import api from './axiosConfig'

export const fetchVentes   = async (params = {}) => (await api.get('/ventes/', { params })).data
export const createVente   = async (data)         => (await api.post('/ventes/', data)).data
export const annulerVente  = async (id)           => (await api.post(`/ventes/${id}/annuler/`)).data
