import api from './api';

export const offerService = {
  // shortcut: one call per request, newest 50 only. Add a buyer offers endpoint if buyers get busier.
  async getBuyerOffers(buyerId) {
    const requests = await api.get(`/api/buyers/${buyerId}/requests`, { params: { limit: 50 } });
    const offers = await Promise.all(
      requests.data.data.map(async (request) => {
        const response = await api.get(`/api/requests/${request.id}/offers`);
        return response.data.data.map((offer) => ({ ...offer, request }));
      })
    );
    return offers.flat();
  },

  async getOffersForRequest(requestId) {
    const response = await api.get(`/api/requests/${requestId}/offers`);
    return response.data;
  },

  async acceptOffer(offerId) {
    const response = await api.post(`/api/offers/${offerId}/accept`);
    return response.data;
  },

  async declineOffer(offerId) {
    const response = await api.post(`/api/offers/${offerId}/decline`);
    return response.data;
  },
};
