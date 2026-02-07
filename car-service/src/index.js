const express = require("express");
const carRoutes = require("./routes");
const healthRoute = require("./health");

const app = express();
app.use(express.json());

app.use("/", healthRoute);
app.use("/", carRoutes);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚗 Car Service running on port ${PORT}`);
});
