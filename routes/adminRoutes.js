const express = require('express');
const route = express.Router();

const adminController = require('../controller/adminController');
const Admin = require('../models/adminModel');

const checkAuth = async (req, res, next) => {
    try {
        if (!req.cookies.userData) {
            return res.redirect('/signup');
        }

        const user = await Admin.findById(req.cookies.userData);
        if (!user) {
            res.clearCookie('userData');
            return res.redirect('/signup');
        }

        req.user = user;
        return next();
    }
    catch (err) {
        console.log(err);
        res.clearCookie('userData');
        return res.redirect('/signup');
    }
}

// pages
route.get('/', checkAuth, adminController.dashboardPage);
route.get('/signup', adminController.signupPage);
route.post('/register', adminController.registerPage);
route.get('/login', adminController.loginPage);
route.post('/login', adminController.loginUser);
route.get('/logout', adminController.logout);
route.get('/add-admin', checkAuth, adminController.addAdminPage);
route.get('/view-admin', checkAuth, adminController.viewAdminPage);
route.get('/edit-admin/:id', checkAuth, adminController.editAdminPage);
route.get('/delete-admin/:id', checkAuth, adminController.deleteAdmin);
route.post('/add-admin', checkAuth, Admin.uploadImage, adminController.insertAdmin);
route.post('/update-admin/:id', checkAuth, Admin.uploadImage, adminController.updateAdmin);

module.exports = route;
