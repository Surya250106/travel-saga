const express = require("express");
const paymentRoutes = require("./routes");
const healthRoute = require("./health");

const app = express();
app.use(express.json());

app.use("/", healthRoute);
app.use("/", paymentRoutes);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`💳 Payment Service running on port ${PORT}`);
});
