import express from "express";
import bodyParser from "body-parser";
import viewEngine from "./config/viewEngine";
import initWebRoutes from "./route/web";
import connectDB from "./config/connectDB"; // 1. Import hàm kết nối MS SQL
require("dotenv").config();

let app = express();

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

viewEngine(app);
initWebRoutes(app);

// 2. Gọi hàm kết nối CSDL trước khi chạy Server
connectDB();

let port = process.env.PORT || 1818;
app.listen(port, () => {
    console.log("Bố mày chạy ở PORT: " + port);
});