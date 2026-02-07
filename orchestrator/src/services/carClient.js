const http = require("../utils/httpClient");

const BASE_URL = process.env.CAR_SERVICE_URL;

module.exports = {
  /**
   * Reserve a car
   */
  reserve: (payload) => {
    return http.post(`${BASE_URL}/reservations`, payload);
  },

  /**
   * Cancel a car reservation (compensation)
   */
  cancel: (reservationId) => {
    return http.delete(`${BASE_URL}/reservations/${reservationId}`);
  }
};
