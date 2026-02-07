const http = require("../utils/httpClient");

const BASE_URL = process.env.HOTEL_SERVICE_URL;

module.exports = {
  /**
   * Reserve a hotel
   */
  reserve: (payload) => {
    return http.post(`${BASE_URL}/reservations`, payload);
  },

  /**
   * Cancel a hotel reservation (compensation)
   */
  cancel: (reservationId) => {
    return http.delete(`${BASE_URL}/reservations/${reservationId}`);
  }
};
