const http = require("../utils/httpClient");

const BASE_URL = process.env.PAYMENT_SERVICE_URL;

module.exports = {
  /**
   * Process payment
   */
  pay: (payload) => {
    return http.post(`${BASE_URL}/payments`, payload);
  },

  /**
   * Refund payment (compensation)
   */
  refund: (paymentId) => {
    return http.post(`${BASE_URL}/refunds`, { paymentId });
  }
};
