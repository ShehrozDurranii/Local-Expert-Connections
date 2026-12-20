import api from './api';

export const orderService = {
  async getBuyerOrders(buyerId, params = {}) {
    const response = await api.get(`/api/buyers/${buyerId}/orders`, { params });
    return response.data;
  },
};
