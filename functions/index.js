const { onRequest } = require("firebase-functions/https");
const { setGlobalOptions } = require("firebase-functions");
const express = require("express");
const cors = require("cors");
const newsRoutes = require("./routes/news");

setGlobalOptions({ maxInstances: 10 });

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/news", newsRoutes);

app.get("/", (req, res) => {
  res.json({ status: "ok", message: "News backend is running (Cloud Function)" });
});

exports.api = onRequest(app);