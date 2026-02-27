sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/UIComponent",
    "sap/m/MessageBox"
], function (Controller, UIComponent, MessageBox) {
    "use strict";

    return Controller.extend("project1.controller.Home", {

        onInit: function () {

            // 🔄 Always read latest role
            this.role = sessionStorage.getItem("role");

            // 🚨 If user tries to access Home without login
            if (!this.role) {
                UIComponent.getRouterFor(this).navTo("Login");
            }
        },

        // 🔐 Admin Access
        goAdmin: function () {

            var role = sessionStorage.getItem("role");

            if (role === "ADMIN") {
                UIComponent.getRouterFor(this).navTo("Admin");
            } else {
                MessageBox.error("Admin Access Only");
            }
        },

        // 🔐 Manager Access
        goManager: function () {

            var role = sessionStorage.getItem("role");

            if (role === "ADMIN" || role === "MANAGER") {
                UIComponent.getRouterFor(this).navTo("Manager");
            } else {
                MessageBox.error("Manager Access Only");
            }
        },

        // 🔐 User Access (All logged users allowed)
        goUser: function () {

            var role = sessionStorage.getItem("role");

            if (role) {
                UIComponent.getRouterFor(this).navTo("User");
            } else {
                MessageBox.error("Please Login First");
            }
        },

        // 🚪 Logout Function
        onLogout: function () {

            sessionStorage.clear();   // 🔥 Clear old role
            UIComponent.getRouterFor(this).navTo("Login");
        }

    });
});
