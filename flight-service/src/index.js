const express = require("express");
const flightRoutes = require("./routes");
const healthRoute = require("./health");

const app = express();
app.use(express.json());

app.use("/", healthRoute);
app.use("/", flightRoutes);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`✈️ Flight Service running on port ${PORT}`);
});
