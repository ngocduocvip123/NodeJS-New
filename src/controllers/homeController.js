import db from "../models/index";

let getHomePage = (req, res) => {
    return res.render("homePage.ejs");
};

let getAboutPage = (req, res) => {
    return res.render("about/aboutPage.ejs");
};

let getLoginPage = (req, res) => {
    return res.render("login.ejs", { message: "", errCode: 0 });
};

let handleLogin = async (req, res) => {
    let email = req.body.email;
    let password = req.body.password;

    if (!email || !password) {
        return res.render("login.ejs", {
            errCode: 1,
            message: "Vui lòng nhập đầy đủ Email và Mật khẩu!"
        });
    }

    try {
        // 1. Tìm người dùng theo Email trong Database
        let user = await db.User.findOne({
            where: { email: email }
        });

        if (user) {
            // 2. So sánh mật khẩu
            if (user.password === password) {
                return res.render("login.ejs", {
                    errCode: 0,
                    message: `Đăng nhập thành công! Chào mừng ${user.firstName || 'bạn'}.`
                });
            } else {
                return res.render("login.ejs", {
                    errCode: 2,
                    message: "Mật khẩu không chính xác!"
                });
            }
        } else {
            return res.render("login.ejs", {
                errCode: 3,
                message: "Email không tồn tại trong hệ thống!"
            });
        }
    } catch (e) {
        console.error(e);
        return res.render("login.ejs", {
            errCode: 4,
            message: "Lỗi kết nối cơ sở dữ liệu!"
        });
    }
};

module.exports = {
    getHomePage: getHomePage,
    getAboutPage: getAboutPage,
    getLoginPage: getLoginPage,
    handleLogin: handleLogin
}