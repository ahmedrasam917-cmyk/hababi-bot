const express = require("express");
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.status(200).send("Hababi Bot is running");
});

app.post("/webhook", (req, res) => {
  const payload = req.body || {};
  const data = payload.data || payload;
  const bodyText = typeof data.body === "string" ? data.body.trim() : "";

  if (bodyText.startsWith("[HBB-REQ]")) {
    console.log("Received order request:", bodyText);
    // ضع هنا منطق حساب الطلب والرد عبر UltraMsg
  }

  res.status(200).json({ status: "ok" });
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
