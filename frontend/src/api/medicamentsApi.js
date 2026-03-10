import api from './axiosConfig'

export const fetchMedicaments    = async (params = {}) => (await api.get('/medicaments/', { params })).data
export const fetchAlertes        = async ()             => (await api.get('/medicaments/alertes/')).data
export const createMedicament    = async (data)         => (await api.post('/medicaments/', data)).data
export const updateMedicament    = async ({ id, ...d }) => (await api.patch(`/medicaments/${id}/`, d)).data
export const deleteMedicament    = async (id)           => api.delete(`/medicaments/${id}/`)
