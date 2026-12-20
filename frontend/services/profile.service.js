import api from './api';

export const profileService = {
  async getProfile(buyerId) {
    const response = await api.get(`/api/buyers/${buyerId}/profile`);
    return response.data;
  },

  async updateProfile(buyerId, data) {
    const response = await api.put(`/api/buyers/${buyerId}/profile`, data);
    return response.data;
  },
};
