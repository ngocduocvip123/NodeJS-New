let getHomePage = (req, res) => {
    return res.render("homePage.ejs");
};

let getAboutPage = (req, res) => {
    return res.render("about/aboutPage.ejs");
};

// Object {
//     key:
//     value:
// }

module.exports = {
    getHomePage: getHomePage,
    getAboutPage: getAboutPage
}