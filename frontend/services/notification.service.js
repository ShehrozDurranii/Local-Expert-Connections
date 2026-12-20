import api from './api';

export const notificationService = {
  async getNotificationPreferences(buyerId) {
    const response = await api.get(`/api/buyers/${buyerId}/notifications`);
    return response.data;
  },

  async updateNotificationPreferences(buyerId, preferences) {
    const response = await api.put(`/api/buyers/${buyerId}/notifications`, { preferences });
    return response.data;
  },
};
