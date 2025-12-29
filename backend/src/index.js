const express = require("express");
const app = express();
const port = 3000;
const path = require("path");
const cors = require("cors");

app.use(cors());

app.get("/", (req, res) => {
  return res.send("Hello express");
});

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use(
  "/upload",
  express.static(path.join(__dirname, "..", "public", "upload"))
);

app.use("/api", require("./admin/routers/admin-api"));
app.use("/api", require("./client/routers/client-api"));

app.listen(port, () => {
  console.log("Server running port ", port);
});
