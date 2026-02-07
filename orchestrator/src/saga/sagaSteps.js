const flightClient = require("../services/flightClient");
const hotelClient = require("../services/hotelClient");
const carClient = require("../services/carClient");
const paymentClient = require("../services/paymentClient");

const { STEPS } = require("../utils/constants");

/**
 * Each step:
 * - action: forward transaction
 * - compensation: undo transaction
 */
module.exports = [
  {
    name: STEPS.RESERVE_FLIGHT,
    action: async (context) => {
      const res = await flightClient.reserve(context.payload);
      context.results.flightReservationId = res.data.reservationId;
    },
    compensation: async (context) => {
      if (context.results.flightReservationId) {
        await flightClient.cancel(context.results.flightReservationId);
      }
    }
  },
  {
    name: STEPS.RESERVE_HOTEL,
    action: async (context) => {
      const res = await hotelClient.reserve(context.payload);
      context.results.hotelReservationId = res.data.reservationId;
    },
    compensation: async (context) => {
      if (context.results.hotelReservationId) {
        await hotelClient.cancel(context.results.hotelReservationId);
      }
    }
  },
  {
    name: STEPS.RESERVE_CAR,
    action: async (context) => {
      const res = await carClient.reserve(context.payload);
      context.results.carReservationId = res.data.reservationId;
    },
    compensation: async (context) => {
      if (context.results.carReservationId) {
        await carClient.cancel(context.results.carReservationId);
      }
    }
  },
  {
    name: STEPS.PROCESS_PAYMENT,
    action: async (context) => {
      const res = await paymentClient.pay(context.payload);
      context.results.paymentId = res.data.paymentId;
    },
    compensation: async (context) => {
      if (context.results.paymentId) {
        await paymentClient.refund(context.results.paymentId);
      }
    }
  }
];
