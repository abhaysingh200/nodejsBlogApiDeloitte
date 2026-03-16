const express = require("express");
const dotenv = require("dotenv");
const colors = require("colors");
const path = require("path");
const dbConnect = require("./config/db");

dotenv.config({ path: path.join(__dirname, "config", "config.env") });

dbConnect();

const app = express();

app.use(express.json());

const categoryRoutes = require("./api/routes/category.route");
const productRoutes = require("./api/routes/product.route");
const authRoutes = require("./api/routes/auth.route");

app.use("/api/categories", categoryRoutes);
app.use("/api/products", productRoutes);
app.use("/api/auth", authRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(
    `Server is running in ${process.env.NODE_ENV} mode on port ${PORT}`.yellow
      .bold,
  );
});
