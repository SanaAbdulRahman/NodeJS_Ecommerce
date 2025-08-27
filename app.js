require('dotenv').config();

const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;
const path = require("path");

const db = require("./config/db");
db();


const userRouter = require("./routes/userRoutes");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.set("view engine", "ejs");
app.set("views", [path.join(__dirname, 'views/users'), path.join(__dirname, 'views/admin'), path.join(__dirname, 'views')]);

app.use(express.static(path.join(__dirname, ("public"))));

app.use("/", userRouter);



app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})

module.exports = app;