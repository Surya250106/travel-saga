const express = require("express");
const hotelRoutes = require("./routes");
const healthRoute = require("./health");

const app = express();
app.use(express.json());

app.use("/", healthRoute);
app.use("/", hotelRoutes);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🏨 Hotel Service running on port ${PORT}`);
});
