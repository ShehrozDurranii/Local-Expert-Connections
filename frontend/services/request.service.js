import api from './api';

export const requestService = {
  async getBuyerRequests(buyerId, params = {}) {
    const response = await api.get(`/api/buyers/${buyerId}/requests`, { params });
    return response.data;
  },

  async getRequestById(requestId) {
    const response = await api.get(`/api/requests/${requestId}`);
    return response.data;
  },

  async createRequest(data) {
    const response = await api.post('/api/requests', data);
    return response.data;
  },

  async cancelRequest(requestId) {
    const response = await api.patch(`/api/requests/${requestId}/cancel`);
    return response.data;
  },
};
