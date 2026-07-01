const express = require("express");
const cors = require("cors");
require("dotenv").config();
require("./db");
const userRoute = require("./routes/userRoute");
const paymentRoute = require("./routes/paymentRoute");
const productRoute = require("./routes/productRoute");
const { handleStripeWebhook } = require("./controllers/paymentController");

const app = express();
app.use(cors());
app.post(
  "/api/payments/webhook",
  express.raw({ type: "application/json" }),
  handleStripeWebhook
);
app.use(express.json());
const port = 3000;

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.use("/api", userRoute);
app.use("/api", paymentRoute);
app.use("/api", productRoute);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
