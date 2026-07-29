import express from "express";


let configViewEngine = (app) => {
    //arrow function
    app.use(express.static("./src/public")); // khai báo thư mục chứa các file tĩnh
    app.set("view engine", "ejs"); // khai báo sử dụng ejs
    app.set("views", "./src/views"); // khai báo thư mục chứa các file views

}

module.exports = configViewEngine;