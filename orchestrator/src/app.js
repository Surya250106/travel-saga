const express = require("express");
const bookingsRoutes = require("./routes/bookings.routes");
const sagasRoutes = require("./routes/sagas.routes");
const healthRoute = require("./health");

const app = express();
app.use(express.json());

app.use("/health", healthRoute);
app.use("/bookings", bookingsRoutes);
app.use("/sagas", sagasRoutes);

module.exports = app;
