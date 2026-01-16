const express = require("express");
const cors = require("cors");

require("./config/db");
require("./models/User");
require("./models/Checkin");

const app = express();
const PORT = 3000;

// middleware
app.use(cors());
app.use(express.json());

const authRoutes = require("./routes/auth");
app.use("/api", authRoutes);

const checkinRoutes = require("./routes/checkin");
app.use("/api", checkinRoutes);

const externalApiRoutes = require("./routes/externalApi");
app.use("/api", externalApiRoutes);


// test ruta
app.get("/", (req, res) => {
  res.json({ message: "BalanceUp backend is running 🚀" });
});

// start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
