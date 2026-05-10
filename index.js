const express = require("express");
const menuRouter = require("./routes/menu.routes");

const app = express();

app.use(express.json());
app.get("/", (req, res) => {
  res.status(200).json({ data: { message: "Menu API running" } });
});
app.use("/menu-items", menuRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Menu API listening at http://localhost:${PORT}`);
});
