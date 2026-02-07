const http = require("../utils/httpClient");

const BASE_URL = process.env.FLIGHT_SERVICE_URL;

module.exports = {
  /**
   * Reserve a flight
   */
  reserve: (payload) => {
    return http.post(`${BASE_URL}/reservations`, payload);
  },

  /**
   * Cancel a flight reservation (compensation)
   */
  cancel: (reservationId) => {
    return http.delete(`${BASE_URL}/reservations/${reservationId}`);
  }
};
