import express from "express";
import homeController from "../controllers/homeController";

let router = express.Router();

let initWebRoutes = (app) => {
    router.get('/', homeController.getHomePage);
    router.get('/about', homeController.getAboutPage);

    // Route Đăng nhập
    router.get('/login', homeController.getLoginPage);   // Hiển thị giao diện đăng nhập
    router.post('/login', homeController.handleLogin);  // Xử lý gửi form đăng nhập

    // Route Đăng ký
    router.get('/register', homeController.getRegisterPage);   // Hiển thị giao diện đăng ký
    router.post('/register', homeController.handleRegister);  // Xử lý gửi form đăng ký

    return app.use("/", router);
}

module.exports = initWebRoutes;