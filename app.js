const express = require("express");
const path = require("path");
const indexRouter = require("./routes/indexRouter");

const app = express();

app.use(express.urlencoded({ extended: true }));

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.use("/", indexRouter);

app.listen(5000, () => console.log("it's globbering time...."));
