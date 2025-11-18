const express = require("express");
const { sequelize } = require("./models");
const app = express();
const PORT = 3000;
const cors = require("cors");
const CategoryRoutes = require("./routes/categoryroutes");
const ProductRoutes = require("./routes/productroutes");

app.use(cors());
app.use(express.json());
app.use("/categories", CategoryRoutes);
app.use("/product", ProductRoutes);

sequelize
  .sync()
  .then(() => {
    console.log("Database connected");
  })
  .catch((error) => {
    console.log(error);
  });

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
